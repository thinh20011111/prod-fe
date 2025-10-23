# Cấu trúc React-Base
## @types

Check types params function

## apis

Bao gồm các api call đến server

## assets

Chứa font, image, css

## common

Các hàm dùng chung

## components

- Có thể tái sử sử dụng
- Không phụ thuộc vào component khác
- Params và func nhận qua props
- Chỉ xử lý local state phục vụ cho việc render ui
- Cách đặt tên components: Tên thư mục + Tên gợi mở chức năng của component, đặt tên là danh từ hoặc cụm danh từ. Chia 1 folder.

## container

Những component + async/await dùng chung ở nhiều chỗ thì viết vào container

## guards

Valid token

## hooks

Custom hooks

## layouts

- Layout cho các pages (bố cục chung cho các trang)
- Có nhiều layout

## locales

Cần import hook translation. Dùng chung 1 bộ từ điển

## pages

- Page UI
- File Index là file root trong pages
- Import các file từ pages, container, component

## routes

Routes tới page (group routes theo layout)

## store

document redux
document redux-saga

## util

Chứa file config

## Responsive

<https://next.material-ui.com/customization/breakpoints/#main-content>
<https://next.material-ui.com/components/grid/#main-content>

## Màu sắc

style phải gọi từ theme vui lòng đọc documents theme từ link <https://next.material-ui.com/customization/theming/>

## Lưu ý:

Không sửa các file

```
.eslintignore
.eslintrc
.prettierignore
.prettierrc
```
