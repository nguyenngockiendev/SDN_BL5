# Hướng dẫn triển khai tính năng Báo cáo bài đăng vi phạm (Report Toy)

Tài liệu này hướng dẫn chi tiết cách bổ sung tính năng **Báo cáo bài đăng vi phạm** từ Backend (`server/src`) đến Frontend (`client/src`), bám sát cấu trúc hiện tại của dự án.

---

## 1. Tổng quan luồng hoạt động

1. **Người dùng** xem chi tiết đồ chơi tại `ToyDetailContent.jsx` (chỉ áp dụng khi đã đăng nhập và không phải chủ đồ chơi).
2. Bấm **"Báo cáo vi phạm"**, chọn lý do có sẵn (ảnh sai sự thật, đồ hỏng nặng, spam...) và ghi chú thêm → gửi `POST /api/toys/:id/report`.
3. **Backend** kiểm tra hợp lệ, chặn tự báo cáo hoặc báo cáo trùng, lưu báo cáo vào mảng `reports` trên document `Toy`.
4. **Admin** tại `ModeratePostsContent.jsx` thấy cảnh báo số lượt báo cáo, có thể lọc riêng các bài bị báo cáo và bấm **"Ẩn bài vi phạm"** (`status: 'hidden'`).

---

## 2. Backend (`server/src`)

### 2.1. Cập nhật Model `server/src/models/Toys.js`
Thêm mảng `reports` vào `toySchema`:

```js
reports: [
  {
    reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    reason: { type: String, required: true, trim: true },
    note: { type: String, default: '', trim: true },
    createdAt: { type: Date, default: Date.now },
  },
],
```

### 2.2. Thêm Route `server/src/modules/toys/toys.route.js`
Thêm route báo cáo (yêu cầu đăng nhập qua `requireUser`):

```js
router.post('/:id/report', requireUser, controller.reportToy);
```

### 2.3. Thêm Controller `server/src/modules/toys/toys.controller.js`
Tái sử dụng `sendSuccess` và `sendError`:

```js
export const reportToy = async (req, res) => {
  try {
    const result = await service.reportToy(req.params.id, req.body, req.user);
    return sendSuccess(res, 201, 'Đã gửi báo cáo cho Admin!', result);
  } catch (error) {
    return sendError(res, error);
  }
};
```

### 2.4. Cập nhật Service `server/src/modules/toys/toys.service.js`
1. **Thêm hàm `reportToy(id, data, user)`:**
   ```js
   export const reportToy = async (id, data, user) => {
     checkId(id);
     const toy = await Toys.findById(id);
     if (!toy) throw { status: 404, message: 'Không tìm thấy đồ chơi!' };
     if (toy.approvalStatus !== 'approved') {
       throw { status: 400, message: 'Chỉ có thể báo cáo bài đăng đang hiển thị!' };
     }
     if (String(toy.owner) === String(user._id)) {
       throw { status: 400, message: 'Bạn không thể tự báo cáo bài đăng của chính mình!' };
     }
     const alreadyReported = toy.reports.some((r) => String(r.reporter) === String(user._id));
     if (alreadyReported) {
       throw { status: 409, message: 'Bạn đã báo cáo bài đăng này rồi!' };
     }

     const reason = requiredText(data.reason, 'lý do báo cáo');
     const note = optionalText(data.note);
     toy.reports.push({ reporter: user._id, reason, note });
     await toy.save();
     return { reportCount: toy.reports.length };
   };
   ```

2. **Ẩn `reports` ở API public (`getToys`, `getToy`):**
   - Trong `getToys`: thêm `.select('-reports')` trước `.lean()`.
   - Trong `getToy`: nếu `user?.role !== 'admin'`, xóa `toy.reports` (hoặc dùng `.select('-reports')` khi không phải admin) để người dùng thường không xem được danh sách người báo cáo.

3. **Cập nhật `getModerationToys(query)` cho Admin:**
   ```js
   export const getModerationToys = (query) => {
     const filter = {};
     if (query.status && query.status !== 'all') filter.approvalStatus = query.status;
     if (query.reported === 'true') filter['reports.0'] = { $exists: true };
     return Toys.find(filter)
       .populate([
         ...populateToy,
         { path: 'reports.reporter', select: 'fullName email' },
       ])
       .sort({ createdAt: -1 })
       .lean();
   };
   ```

> **Lưu ý:** Hàm `reviewToy` hiện tại đã hỗ trợ sẵn `data.status === 'hidden'` cho các bài đang `approved`, nên Admin có thể ẩn bài vi phạm mà không cần viết thêm endpoint mới.

---

## 3. Frontend — Người dùng báo cáo (`client/src/features/toys`)

### 3.1. `client/src/features/toys/api/toys-api.jsx`
```js
export const reportToyAPI = async (id, data) =>
  (await api.post('/toys/' + id + '/report', data)).data;
```

### 3.2. `client/src/features/toys/hooks/useToyDetail.jsx`
Thêm state và hàm `reportToy` trả ra cho `ToyDetailPage` / `ToyDetailContent`:

```jsx
const [reporting, setReporting] = useState(false);
const [reportMessage, setReportMessage] = useState('');
const [reportError, setReportError] = useState('');

async function reportToy(reason, note) {
  try {
    setReporting(true);
    setReportError('');
    const result = await reportToyAPI(id, { reason, note });
    setReportMessage(result.message);
    return true;
  } catch (error) {
    setReportError(errorMessage(error));
    return false;
  } finally {
    setReporting(false);
  }
}
```

### 3.3. `client/src/features/toys/components/ToyDetailContent.jsx`
- Nhận thêm props: `reporting`, `reportMessage`, `reportError`, `onReport`.
- Khi `user && !ownToy && toy.approvalStatus === 'approved'`, hiển thị nút **"Báo cáo vi phạm"**.
- Khi bấm vào, mở form/modal nhỏ gồm:
  - `<select name="reason">` với các lựa chọn:
    - `Ảnh sai sự thật`
    - `Đồ chơi hỏng nặng / không an toàn`
    - `Spam / thông tin giả`
    - `Nội dung không phù hợp`
  - `<textarea name="note">` (ghi chú thêm, không bắt buộc).
  - Nút **Gửi báo cáo** (`disabled={reporting}`) và **Hủy**.
- Nếu `reportMessage` có giá trị, hiển thị thông báo thành công và đóng form.

---

## 4. Frontend — Admin xử lý (`client/src/features/admin`)

### 4.1. `client/src/features/admin/api/admin-api.jsx`
Cập nhật `getModerationToysAPI` nhận thêm tham số `reported`:

```js
export const getModerationToysAPI = async (status, reported) =>
  (await api.get('/admin/toys', { params: { status, reported } })).data;
```

### 4.2. `client/src/features/admin/hooks/useModeratePosts.jsx`
- Thêm state `const [onlyReported, setOnlyReported] = useState(false);`.
- Truyền `onlyReported` vào `getModerationToysAPI(status, onlyReported ? 'true' : undefined)` và thêm `onlyReported` vào dependency array của `useEffect`.

### 4.3. `client/src/features/admin/components/ModeratePostsContent.jsx`
1. **Thêm checkbox lọc bài bị báo cáo** cạnh `<select>` trạng thái duyệt:
   ```jsx
   <label className="flex items-center gap-xs">
     <input
       type="checkbox"
       checked={onlyReported}
       onChange={(e) => setOnlyReported(e.target.checked)}
     />
     Chỉ hiện bài bị báo cáo
   </label>
   ```
2. **Hiển thị cảnh báo báo cáo trên từng card:**
   ```jsx
   {toy.reports?.length > 0 && (
     <div className="p-sm rounded-md bg-red-50 border border-red-200 text-sm">
       <p className="font-semibold text-light-error">
         Cảnh báo: {toy.reports.length} lượt báo cáo
       </p>
       <ul className="list-disc pl-md mt-xs">
         {toy.reports.map((report, idx) => (
           <li key={idx}>
             <strong>{report.reason}</strong>
             {report.note ? ` — ${report.note}` : ''}
           </li>
         ))}
       </ul>
     </div>
   )}
   ```
3. **Cho phép Admin ẩn bài đã duyệt nếu bị báo cáo:**
   Mở rộng điều kiện hiển thị form xử lý:
   - Nếu `toy.approvalStatus === 'pending'`: hiện nút `Duyệt bài` (`approved`) và `Từ chối` (`rejected`).
   - Nếu `toy.approvalStatus === 'approved' && toy.reports?.length > 0`: hiện ô nhập lý do + nút `Ẩn bài vi phạm` (`value="hidden"`).

---

## 5. Checklist kiểm thử nhanh

- [ ] Đăng nhập tài khoản A đăng bài và dùng Admin duyệt bài đó.
- [ ] Tài khoản A tự vào chi tiết bài của mình → **không** thấy nút báo cáo (hoặc API trả `400` nếu gọi trực tiếp).
- [ ] Đăng nhập tài khoản B vào chi tiết bài của A → bấm **Báo cáo vi phạm**, chọn lý do và gửi → nhận thông báo thành công.
- [ ] Tài khoản B gửi báo cáo lần 2 cho cùng bài đó → API trả `409` (*"Bạn đã báo cáo bài đăng này rồi!"*).
- [ ] Đăng nhập Admin → vào Kiểm duyệt bài đăng, bật **"Chỉ hiện bài bị báo cáo"** (hoặc chuyển trạng thái sang `Tất cả` / `Đã duyệt`) → thấy cảnh báo `1 lượt báo cáo` và lý do → nhập lý do và bấm **Ẩn bài vi phạm**.
- [ ] Kiểm tra trang Khám phá (`ExploreToysContent`) → bài bị ẩn không còn hiển thị.
