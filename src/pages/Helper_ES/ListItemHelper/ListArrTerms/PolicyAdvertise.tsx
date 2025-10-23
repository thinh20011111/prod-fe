import { Box, Link, Tooltip, Typography } from '@mui/material';
import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

function createData(stt, product, license, contentReport) {
  return { stt, product, license, contentReport };
}
const rows = [
  createData(
    1,
    <div>
      <span>Mỹ phẩm</span>
      <span style={{ position: 'relative' }}>
        <Tooltip
          placement="top-start"
          title="Nghị Định 181/2013/NĐ-CP quy định chi tiết một số điều của Luật Quảng Cáo (“Nghị định 181”), Điều 4"
          arrow
          PopperProps={{
            sx: {
              '& .MuiTooltip-tooltip': {
                fontSize: '14px',
                padding: '10px'
              }
            }
          }}
        >
          <span
            style={{
              fontSize: '12px',
              position: 'absolute',
              bottom: '4px',
              right: '-7px',
              cursor: 'pointer'
            }}
          >
            1
          </span>
        </Tooltip>
      </span>
    </div>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Phiếu công bố sản phẩm mỹ phẩm theo quy định của pháp luật về dược.
      </li>
      <li>
        Tài liệu chứng minh tính an toàn, hiệu quả của mỹ phẩm và tuân thủ theo
        hướng dẫn về công bố tính năng sản phẩm mỹ phẩm của hiệp hội quốc tế
        (nếu có).
      </li>
      <li>
        <span>Xác nhận nội dung quảng cáo của sở Y tế cấp.</span>
        <span style={{ position: 'relative' }}>
          <Tooltip
            placement="top-start"
            title="Thông tư 09/2015/TT-BYT quy định về xác nhận nội dung quảng cáo đối với sản phẩm, hàng hóa đặc biệt thuộc lĩnh vực quản lý của Bộ Y tế (“Thông tư 19”), Điều 12.2(a)"
            arrow
            PopperProps={{
              sx: {
                '& .MuiTooltip-tooltip': {
                  fontSize: '14px',
                  padding: '10px'
                }
              }
            }}
          >
            <span
              style={{
                fontSize: '12px',
                position: 'absolute',
                bottom: '4px',
                right: '-7px',
                cursor: 'pointer'
              }}
            >
              2
            </span>
          </Tooltip>
        </span>
      </li>
    </ul>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Nội dung quảng cáo mỹ phẩm phải phù hợp với các tài liệu sau đây:
        <ul style={{ width: '95%', listStyle: 'inside' }}>
          <li>
            Phiếu công bố sản phẩm mỹ phẩm theo quy định của pháp luật về dược
          </li>
          <li>
            Tài liệu chứng minh tính an toàn, hiệu quả của mỹ phẩm và tuân thủ
            theo hướng dẫn về công bố tính năng sản phẩm mỹ phẩm của hiệp hội
            quốc tế ( nếu có).
          </li>
        </ul>
      </li>
      <li>
        Quảng cáo mỹ phẩm phải có các nội dung sau đây:
        <ul style={{ width: '95%', listStyle: 'inside' }}>
          <li>Tên mỹ phẩm</li>
          <li>Tính năng, công dụng của mỹ phẩm</li>
          <li>
            Tên, địa chỉ, của tổ chức, cá nhân chịu trách nhiệm đưa sản phẩm ra
            thị trường
          </li>
          <li>Các cảnh báo theo quy định của các hiệp định quốc tế.</li>
        </ul>
      </li>
      <li>Không được quảng cáo mỹ gây hiểu nhầm sản phẩm đó là thuốc.</li>
    </ul>
  ),
  createData(
    2,
    <div>
      <span>Thực phẩm, phụ gia thực phẩm</span>
      <span style={{ position: 'relative' }}>
        <Tooltip
          placement="top-start"
          title="Nghị định 181/2013/NĐ-CP quy định chi tiết một số điều của Luật Quảng Cáo, Điều 4"
          arrow
          PopperProps={{
            sx: {
              '& .MuiTooltip-tooltip': {
                fontSize: '14px',
                padding: '10px'
              }
            }
          }}
        >
          <span
            style={{
              fontSize: '12px',
              position: 'absolute',
              bottom: '4px',
              right: '-9px',
              cursor: 'pointer'
            }}
          >
            3
          </span>
        </Tooltip>
      </span>
    </div>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Giấy tiếp nhận bản công bố hợp quy hoặc Giấy xác nhận phù hợp quy định
        an toàn thực phẩm.
      </li>
      <li>
        Xác nhận nội dung quảng cáo của cơ quan cấp Giấy tiếp nhận bản đăng ký
        công bố sản phẩm cấp.
        <span style={{ position: 'relative' }}>
          <Tooltip
            placement="top-start"
            title="Nghị định số 15/2018/ND-CP( Chính Phủ, ngày 02 tháng 02 năm 2019) hướng dẫn Luật an toàn thực phẩm, được sửa đổi , bổ sung tại từng thời điểm (“ Nghị Định 15”), điều 27.5(a)"
            arrow
            PopperProps={{
              sx: {
                '& .MuiTooltip-tooltip': {
                  fontSize: '14px',
                  padding: '10px'
                }
              }
            }}
          >
            <span
              style={{
                fontSize: '12px',
                position: 'absolute',
                bottom: '4px',
                right: '-7px',
                cursor: 'pointer'
              }}
            >
              4
            </span>
          </Tooltip>
        </span>
      </li>
    </ul>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Quảng cáo thực phẩm, phụ gia thực phẩm phải có các nội dung sau đây:
        <ul style={{ width: '95%', listStyle: 'inside' }}>
          <li>Tên thực phẩm, phụ gia thực phẩm</li>
          <li>
            Tên, địa chỉ của tổ chức, cá nhân chịu trách nhiệm đưa sản phẩm ra
            thị trường.
          </li>
        </ul>
      </li>
      <li>
        Quảng cáo thực phẩm chức năng phải thực hiện theo quy định trên và các
        nội dung sau đây:
        <ul style={{ width: '95%', listStyle: 'inside' }}>
          <li>Tác dụng chính và các tác dụng phụ (nếu có)</li>
          <li>
            Khuyến cáo “Sản phẩm này không phải là thuốc và không có tác dụng
            thay thế thuốc chữa bệnh”.
          </li>
        </ul>
      </li>
      <li>
        Không được quảng cáo thực phẩm chức năng gây hiểu nhầm sản phẩm đó là
        thuốc.
      </li>
      <li>
        Quảng cáo thực phẩm bảo vệ sức khỏe phải có khuyến cáo “Thực phẩm này
        không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh”; chữ
        viết phải rõ ràng, có màu tương phản với màu nền
        <span style={{ position: 'relative' }}>
          <Tooltip
            placement="top-start"
            title="Nghị Định 15. Điều 27.3"
            arrow
            PopperProps={{
              sx: {
                '& .MuiTooltip-tooltip': {
                  fontSize: '14px',
                  padding: '10px'
                }
              }
            }}
          >
            <span
              style={{
                fontSize: '12px',
                position: 'absolute',
                bottom: '3px',
                right: '-8px',
                cursor: 'pointer'
              }}
            >
              5
            </span>
          </Tooltip>
        </span>
      </li>
    </ul>
  ),
  createData(
    3,
    <div>
      <span>
        Hoá chất, chế phẩm diệt côn trùng, diệt khuẩn dùng trong gia dụng và y
        tế
      </span>
      <span style={{ position: 'relative' }}>
        <Tooltip
          placement="top-start"
          title="Nghị định 181/2013/NĐ-CP quy định chi tiết một số điều của Luật Quảng Cáo, Điều 6"
          arrow
          PopperProps={{
            sx: {
              '& .MuiTooltip-tooltip': {
                fontSize: '14px',
                padding: '10px'
              }
            }
          }}
        >
          <span
            style={{
              fontSize: '12px',
              position: 'absolute',
              bottom: '5px',
              right: '-8px',
              cursor: 'pointer'
            }}
          >
            6
          </span>
        </Tooltip>
      </span>
    </div>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Giấy tiếp nhận bản công bố hợp quy hoặc giấy xác nhận công bố phù hợp
        quy định an toàn thực phẩm.
      </li>
      <li>
        Xác nhận nội dung quảng cáo của cơ quan cấp Giấy tiếp nhận đăng ký bản
        công bố sản phẩm cấp.
        <span style={{ position: 'relative' }}>
          <Tooltip
            placement="top-start"
            title="Thông tư 09/2015/TT-BYT quy định về xác nhận nội dung quảng cáo đối với sản phẩm, hàng hóa đặc biệt thuộc lĩnh vực quản lý của Bộ Y tế (“Thông tư 19”), Điều 12.1(đ)"
            arrow
            PopperProps={{
              sx: {
                '& .MuiTooltip-tooltip': {
                  fontSize: '14px',
                  padding: '10px'
                }
              }
            }}
          >
            <span
              style={{
                fontSize: '12px',
                position: 'absolute',
                bottom: '3px',
                right: '-5px',
                cursor: 'pointer'
              }}
            >
              7
            </span>
          </Tooltip>
        </span>
      </li>
    </ul>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Nội dung quảng cáo hóa chất, chế phẩm diệt côn trùng, diệt khuẩn dùng
        trong gia dụng và y tế phải phù hợp với Giấy chứng nhận đăng ký lưu hành
        do Bộ Y tế cấp.
      </li>
      <li>
        Quảng cáo cáo hóa chất, chế phẩm diệt côn trùng, diệt khuẩn dùng trong
        gia dụng và y tế phải có nội dung sau đây:
        <ul style={{ width: '95%', listStyle: 'inside' }}>
          <li>
            Tên hóa chất, chế phẩm diệt côn trùng, diệt khuẩn dùng trong gia
            dụng và y tế
          </li>
          <li>
            Tính năng, công dụng của hóa chất, chế phẩm diệt côn trùng, diệt
            khuẩn dùng trong gia dụng và y tế
          </li>
          <li>
            Tên, địa chỉ của tổ chức, cá nhân chịu trách nhiệm đưa sản phẩm ra
            thị trường
          </li>
          <li>
            Khuyến cáo “Đọc kỹ hướng dẫn sử dụng đối với các sản phẩm có sử dụng
            hóa chất trong danh mục hạn chế sử dụng”.
          </li>
        </ul>
      </li>
    </ul>
  ),
  createData(
    4,
    <div>
      <span>Trang thiết bị y tế</span>
      <span style={{ position: 'relative' }}>
        <Tooltip
          placement="top-start"
          title="Nghị định 181, Điều 7 và nghị định số 98/2021/ND-CP(Chính Phủ, ngày 8 tháng 11 năm 2021) quy định về quản lý trang thiết bị y tế(“ Nghị Định 98”), Điều 62."
          arrow
          PopperProps={{
            sx: {
              '& .MuiTooltip-tooltip': {
                fontSize: '14px',
                padding: '10px'
              }
            }
          }}
        >
          <span
            style={{
              fontSize: '12px',
              position: 'absolute',
              bottom: '5px',
              right: '-8px',
              cursor: 'pointer'
            }}
          >
            8
          </span>
        </Tooltip>
      </span>
    </div>,
    <ul style={{ listStyle: 'none' }}>
      <li>Giấy chứng nhận đăng ký lưu hành.</li>
      <li>
        Xác nhận nội dung quảng cáo của cơ quan cấp Giấy tiếp nhận đăng ký bản
        công bố sản phẩm cấp.
        <span style={{ position: 'relative' }}>
          <Tooltip
            placement="top-start"
            title="Nghị định 15, Điều 27.5 (a)"
            arrow
            PopperProps={{
              sx: {
                '& .MuiTooltip-tooltip': {
                  fontSize: '14px',
                  padding: '10px'
                }
              }
            }}
          >
            <span
              style={{
                fontSize: '12px',
                position: 'absolute',
                bottom: '3px',
                right: '-5px',
                cursor: 'pointer'
              }}
            >
              9
            </span>
          </Tooltip>
        </span>
      </li>
    </ul>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Quảng cáo trang thiết bị y tế phải có các nội dung sau đây:
        <ul style={{ width: '95%', listStyle: 'inside' }}>
          <li>
            Tên trang thiết bị y tế, chủng loại, mã sản phẩm, hãng sản xuất,
            nước sản xuất
          </li>
          <li>Sổ lưu hành</li>
          <li>
            Tên, địa chỉ của chủ sở hữu số lưu hành trang thiết bị y tế hoặc tổ
            chức được chủ sở hữu số lưu hành trang thiết bị y tế ủy quyền
          </li>
          <li>
            Cảnh báo liên quan đến sức khỏe người sử dụng, điều kiện bảo
            quản(nếu có).
          </li>
        </ul>
      </li>
      <li>
        Quảng cáo cáo hóa chất, chế phẩm diệt côn trùng, diệt khuẩn dùng trong
        gia dụng và y tế phải có nội dung sau đây:
        <ul style={{ width: '95%', listStyle: 'inside' }}>
          <li>
            Tên hóa chất, chế phẩm diệt côn trùng, diệt khuẩn dùng trong gia
            dụng và y tế
          </li>
          <li>
            Tính năng, công dụng của hóa chất, chế phẩm diệt côn trùng, diệt
            khuẩn dùng trong gia dụng và y tế
          </li>
          <li>
            Tên, địa chỉ của tổ chức, cá nhân chịu trách nhiệm đưa sản phẩm ra
            thị trường
          </li>
          <li>
            Khuyến cáo “Đọc kỹ hướng dẫn sử dụng đối với các sản phẩm có sử dụng
            hóa chất trong danh mục hạn chế sử dụng”.
          </li>
        </ul>
      </li>
    </ul>
  ),
  createData(
    5,
    <div>
      <span>Sản phẩm sữa và sản phẩm dinh dưỡng bổ sung cho trẻ</span>
      <span style={{ position: 'relative' }}>
        <Tooltip
          placement="top-start"
          title="Nghị định 181/2013/NĐ-CP quy định chi tiết một số điều của Luật Quảng Cáo, Điều 8"
          arrow
          PopperProps={{
            sx: {
              '& .MuiTooltip-tooltip': {
                fontSize: '14px',
                padding: '10px'
              }
            }
          }}
        >
          <span
            style={{
              fontSize: '12px',
              position: 'absolute',
              bottom: '5px',
              right: '-12px',
              cursor: 'pointer'
            }}
          >
            10
          </span>
        </Tooltip>
      </span>
    </div>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Giấy tiếp nhận bản công bố hợp quy hoặc Giấy xác nhận công bố phù hợp
        quy định an toàn thực phẩm.
      </li>
      <li>
        Xác nhận nội dung quảng cáo của cơ quan cấp Giấy tiếp nhận đăng ký bản
        công bố sản phẩm cấp.
        <span style={{ position: 'relative' }}>
          <Tooltip
            placement="top-start"
            title="Nghị định 15, Điều 27.5(a)"
            arrow
            PopperProps={{
              sx: {
                '& .MuiTooltip-tooltip': {
                  fontSize: '14px',
                  padding: '10px'
                }
              }
            }}
          >
            <span
              style={{
                fontSize: '12px',
                position: 'absolute',
                bottom: '3px',
                right: '-9px',
                cursor: 'pointer'
              }}
            >
              11
            </span>
          </Tooltip>
        </span>
      </li>
    </ul>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Nội dung quảng cáo sản phẩm và sản phẩm dinh dưỡng bổ sung dùng cho trẻ
        phải phù hợp với Giấy tiếp nhận bản công bố hợp quy hoặc Giấy xác nhận
        công bố phù hợp với quy định an toàn thực phẩm.
      </li>
      <li>
        Quảng cáo sản phẩm sữa và sản phẩm dinh dưỡng bổ sung dùng cho trẻ phải
        có các nội dung sau đây:
        <span style={{ position: 'relative' }}>
          <Tooltip
            placement="top-start"
            title="Nghị định số 100/2014/NĐ-CP( Chính phủ, ngày 6 tháng 11 năm 2014) quy định về kinh doanh và sử dụng sản phẩm dinh dưỡng dùng cho trẻ nhỏ, bình bú và ngậm nhân tạo, điều 6.2"
            arrow
            PopperProps={{
              sx: {
                '& .MuiTooltip-tooltip': {
                  fontSize: '14px',
                  padding: '10px'
                }
              }
            }}
          >
            <span
              style={{
                fontSize: '12px',
                position: 'absolute',
                bottom: '3px',
                right: '-12px',
                cursor: 'pointer'
              }}
            >
              12
            </span>
          </Tooltip>
        </span>
        <ul style={{ width: '95%', listStyle: 'inside' }}>
          <li>
            Phần đầu của quảng cáo phải có nội dung: “Sữa mẹ là thức ăn tốt nhất
            cho sức khỏe và sự phát triển toàn diện của trẻ nhỏ”
          </li>
          <li>
            Nội dung quảng cáo phải nêu rõ “Sản phẩm này là thức ăn bổ sung và
            được ăn thêm cùng với sữa mẹ dùng cho trẻ trên 06 tháng tuổi”.
          </li>
        </ul>
      </li>
    </ul>
  ),
  createData(
    6,
    <div>
      <span>Dịch vụ khám bệnh, chữa bệnh</span>
      <span style={{ position: 'relative' }}>
        <Tooltip
          placement="top-start"
          title="Nghị Định 81, Điều 9"
          arrow
          PopperProps={{
            sx: {
              '& .MuiTooltip-tooltip': {
                fontSize: '14px',
                padding: '10px'
              }
            }
          }}
        >
          <span
            style={{
              fontSize: '12px',
              position: 'absolute',
              bottom: '5px',
              right: '-12px',
              cursor: 'pointer'
            }}
          >
            13
          </span>
        </Tooltip>
      </span>
    </div>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Giấy phép hoạt động khám bệnh, chữa bệnh đối với cơ sở khám bệnh, chữa
        bệnh hoặc Chứng chỉ hành nghề khám bệnh, chữa bệnh đối với người hành
        nghề khám bệnh, chữa bệnh.
      </li>
      <li>
        Xác nhận nội dung quảng cáo của Cục quản lý khám bệnh (đối với dịch vụ
        khám bệnh, chữa bệnh bằng phương pháp y học hiện đại do Bộ trưởng Bộ Y
        tế cấp phép hoạt động, phê duyệt danh mục chuyên môn kỹ thuật) hoặc Cụ
        quản lý y, dược cổ truyền (đối với dịch vụ khám bệnh, chữa bệnh bằng
        phương pháp y học cổ truyền do Bộ trưởng Bộ Y tế cấp phép hoạt động, phê
        duyệt danh mục chuyên môn kỹ thuật) hoặc Sở Y tế (đối với cơ sở khám
        bệnh chữa bệnh do Giám đốc Sở Y tế cấp phép hoạt động, phê duyệt danh
        mục chuyên môn kỹ thuật) cấp
        <span style={{ position: 'relative' }}>
          <Tooltip
            placement="top-start"
            title="Thông tư 09, ĐIều 12.1(c), 12.1(d)và(đ); Điều 12.2(b)"
            arrow
            PopperProps={{
              sx: {
                '& .MuiTooltip-tooltip': {
                  fontSize: '14px',
                  padding: '10px'
                }
              }
            }}
          >
            <span
              style={{
                fontSize: '12px',
                position: 'absolute',
                bottom: '3px',
                right: '-13px',
                cursor: 'pointer'
              }}
            >
              14
            </span>
          </Tooltip>
        </span>
      </li>
    </ul>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Nội dung quảng cáo dịch vụ khám bệnh, chữa bệnh phải phù hợp với Giấy
        phép hoạt động khám bệnh, chữa bệnh đối với cơ sở khám bệnh, chữa bệnh
        hoặc Chứng chỉ hành nghề khám bệnh, chữa bệnh đối với người hành nghề
        khám bệnh, chữa bệnh.
      </li>
      <li>
        Quảng cáo dịch vụ khám bệnh, chữa bệnh phải có nội dung sau đây:
        <ul style={{ listStyle: 'inside' }}>
          <li>
            Tên, địa chỉ của cơ sở khám bệnh, chữa bệnh nơi được cấp phép hoạt
            động
          </li>
          <li>
            Phạm vi hoạt động chuyên môn kỹ thuật chính ghi trong Giấy phép hoạt
            động hoặc Chứng chỉ hành nghề đã được cơ quan có thẩm quyền về y tế
            cấp phép.
          </li>
        </ul>
      </li>
    </ul>
  ),
  createData(
    7,
    <div>
      <span>
        Thuốc bảo vệ thực vật, nguyên liệu thuốc bảo vệ thực vật, vật tư bảo vệ
        thực vật, sinh vật có ích dùng trong bảo vệ thực vật thuốc thú y, vật tư
        thú y
      </span>
      <span style={{ position: 'relative' }}>
        <Tooltip
          placement="top-start"
          title="Nghị định 181/2013/NĐ-CP quy định chi tiết một số điều của Luật Quảng Cáo, Điều 10."
          arrow
          PopperProps={{
            sx: {
              '& .MuiTooltip-tooltip': {
                fontSize: '14px',
                padding: '10px'
              }
            }
          }}
        >
          <span
            style={{
              fontSize: '12px',
              position: 'absolute',
              bottom: '5px',
              right: '-12px',
              cursor: 'pointer'
            }}
          >
            15
          </span>
        </Tooltip>
      </span>
    </div>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Giấy chứng nhận đăng ký thuốc bảo vệ thực vật (áp dụng cho thuốc bảo vệ
        thực vật)
      </li>
      <li>Giấy phép kiểm dịch thực vật(áp dụng cho sinh vật)</li>
      <li>
        Giấy phép lưu hành sản phẩm và bản tóm tắt đặc tính của sản phẩm (áp
        dụng cho thuốc thú ý, vật tư thú y);
      </li>
      <li>
        Xác nhận nội dung quảng cáo của Cục Bảo vệ thực vật hoặc chi cục Bảo vệ
        thực vật hoặc Chi cục Trồng trọt và Bảo vệ thực vật cấp
        <span style={{ position: 'relative' }}>
          <Tooltip
            placement="top-start"
            title="Thông tư số 21/2015/TT-BNNPTNT (Bộ Nông Nghiệp và Phát Triển Nông Thôn, ngày 8 tháng 6 năm 2015)(“Thông tư 21”)"
            arrow
            PopperProps={{
              sx: {
                '& .MuiTooltip-tooltip': {
                  fontSize: '14px',
                  padding: '10px'
                }
              }
            }}
          >
            <span
              style={{
                fontSize: '12px',
                position: 'absolute',
                bottom: '5px',
                right: '-12px',
                cursor: 'pointer'
              }}
            >
              16
            </span>
          </Tooltip>
        </span>
      </li>
    </ul>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Nội dung quảng cáo thuốc bảo vệ thực vật, nguyên liệu thuốc bảo vệ thực
        vật, vật tư bảo vệ thực vật phải phù hợp với Giấy chứng nhận đăng ký
        thuốc bảo vệ thực vật.
      </li>
      <li>
        Nội dung quảng cáo sinh vật có ích dùng trong bảo vệ thực vật phải phù
        hợp với Giấy phép kiểm dịch thực vật.
      </li>
      <li>
        Nội dung quảng cáo thuốc thú y, vật tư thú y phải phù hợp với Giấy phép
        lưu hành sản phẩm và bản tóm tắt đặc tính của sản phẩm.
      </li>
      <li>
        Quảng cáo thuốc bảo vệ thực vật, nguyên liệu thuốc bảo vệ thực vật, vật
        tư bảo vệ thực vật, sinh vật có ích dùng trong bảo vệ thực vật, thuốc
        thú y, vật tư thú y phải có các nội dung sau đây:
        <ul style={{ listStyle: 'inside' }}>
          <li>
            Tên thuốc bảo vệ thực vật, nguyên liệu thuốc bảo vệ thực vật, vật tư
            bảo vệ thực vật, sinh vật có ích dùng trong bảo vệ thực vật, thuốc
            thú y, vật tư thú y
          </li>
          <li>
            Tính năng, tác dụng và những điều cần lưu ý khi sử dụng, bảo quản
          </li>
          <li>
            Tên, địa chỉ của tổ chức, cá nhân chịu trách nhiệm đưa sản phẩm ra
            thị trường. Ngoài ra, quảng cáo thuốc bảo vệ thực vật phải có các
            nội dung sau đây:
            <span style={{ position: 'relative' }}>
              <Tooltip
                placement="top-start"
                title="Thông tư số 21/2015/TT-BNNPTNT (Bộ Nông Nghiệp và Phát Triển Nông Thôn, ngày 8 tháng 6 năm 2015)(“Thông tư 21”). ĐIều 60.1"
                arrow
                PopperProps={{
                  sx: {
                    '& .MuiTooltip-tooltip': {
                      fontSize: '14px',
                      padding: '10px'
                    }
                  }
                }}
              >
                <span
                  style={{
                    fontSize: '12px',
                    position: 'absolute',
                    bottom: '5px',
                    right: '-12px',
                    cursor: 'pointer'
                  }}
                >
                  17
                </span>
              </Tooltip>
            </span>
            <ul
              style={{
                listStyle: 'lower-alpha',
                width: '90%',
                marginLeft: '12px',
                textAlign: 'justify'
              }}
            >
              <li>Tên thương phẩm, tên hoạt chất thuốc bảo vệ thực vật</li>
              <li>
                Tính năng tác dụng và những điều lưu ý khi sử dụng, bảo quản
                thuốc bảo vệ thực vật; Tên, địa chỉ của tổ chức, cá nhân đăng
                ký, phân phối
              </li>
              <li>Hướng dẫn sử dụng</li>
              <li>
                Cảnh báo về mức độ nguy hiểm, độc hại và chỉ dẫn phòng ngừa tác
                hại của thuốc bảo vệ thực vật
              </li>
            </ul>
          </li>
        </ul>
      </li>
    </ul>
  ),
  createData(
    8,
    <div>
      <span>
        Phân bón, chế phẩm sinh học phục vụ trồng trọt thức ăn chăn nuôi, chế
        phẩm sinh học phục vụ chăn nuôi giống cây trồng, giống vật nuôi
      </span>
      <span style={{ position: 'relative' }}>
        <Tooltip
          placement="top-start"
          title="Nghị Định 181, Điều 11"
          arrow
          PopperProps={{
            sx: {
              '& .MuiTooltip-tooltip': {
                fontSize: '14px',
                padding: '10px'
              }
            }
          }}
        >
          <span
            style={{
              fontSize: '12px',
              position: 'absolute',
              bottom: '5px',
              right: '-12px',
              cursor: 'pointer'
            }}
          >
            18
          </span>
        </Tooltip>
      </span>
    </div>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Giấy chứng nhận chất lượng sản phẩm hoặc văn bản công bố chất lượng sản
        phẩm
      </li>
      <li>
        Xác nhận nội dung quảng cáo của Sở Nông nghiệp và phát triển nông thôn
        cấp
        <span style={{ position: 'relative' }}>
          <Tooltip
            placement="top-start"
            title="Nghị định 84/2019/NĐ-CP(Chính phủ, ngày 14 tháng 11 năm 2019) về quản lý phân bón, Điều 24.2"
            arrow
            PopperProps={{
              sx: {
                '& .MuiTooltip-tooltip': {
                  fontSize: '14px',
                  padding: '10px'
                }
              }
            }}
          >
            <span
              style={{
                fontSize: '12px',
                position: 'absolute',
                bottom: '5px',
                right: '-12px',
                cursor: 'pointer'
              }}
            >
              19
            </span>
          </Tooltip>
        </span>
      </li>
    </ul>,
    <ul style={{ listStyle: 'none' }}>
      <li>
        Nội dung quảng cáo phân bón, chế phẩm sinh học phục vụ trồng trọt, thức
        ăn chăn nuôi, chế phẩm sinh học phục vụ chăn nuôi, giống cây trồng,
        giống vật nuôi phải phù hợp với Giấy chứng nhận chất lượng sản phẩm hoặc
        văn bản công bố chất lượng sản phẩm.
      </li>
      <li>
        Quảng cáo phân bón, chế phẩm sinh học phục vụ trồng trọt, thức ăn chăn
        nuôi, chế phẩm sinh học phục vụ chăn nuôi, giống cây trồng, giống vật
        nuôi phải có nội dung sau đây:
        <ul
          style={{
            width: '95%',
            marginLeft: '15px',
            listStyle: 'lower-alpha'
          }}
        >
          <li>
            Tên phân bón, chế phẩm sinh học phục vụ trồng trọt, thức ăn chăn
            nuôi, chế phẩm sinh học phục vụ chăn nuôi, giống cây trồng, vật
            nuôi.
          </li>
          <li>
            Tên, địa chỉ của tổ chức, cá nhân chịu trách nhiệm đưa sản phẩm ra
            thị trường.
          </li>
        </ul>
      </li>
    </ul>
  )
];
const tableStyle = {
  border: '1px solid #ccc',
  minWidth: '650px'
};
const cellStyle = {
  border: '1px solid #ccc',
  padding: '8px'
};
export const PolicyAdvertise = [
  {
    id: 'policy_advertise',
    title: 'Điều khoản EMSO',
    title_term: 'Điều khoản và chính sách',
    title_child_term: 'Chính sách quảng cáo',
    title_content: 'CHÍNH SÁCH VỀ QUẢNG CÁO',
    list_content: [
      {
        id: '1',
        title: 'Giới thiệu',
        sub_content: [
          {
            id: '1.1',
            title:
              'Chính Sách Quảng Cáo của Nền tảng Mạng xã hội EMSO được xây dựng nhằm đảm bảo môi trường quảng cáo lành mạnh trên Nền tảng Mạng xã hội EMSO. Chính Sách Quảng Cáo của chúng tôi được thiết kế để giúp quảng cáo của Người dùng không chỉ tuân thủ pháp luật mà còn đảm bảo đáp ứng được những trải nghiệm an toàn và tích cực cho Người dùng.'
          },
          {
            id: '1.2',
            title:
              'Chúng tôi tin rằng, với những quy định về Chính Sách Quảng Cáo, chúng tôi cam kết tạo nên một Nền tảng Mạng xã hội an toàn, tiện ích, bảo vệ quyền và lợi ích hợp pháp của Người dùng và đặc biệt là góp phần thúc đẩy tăng trưởng dựa trên Chính Sách Quảng Cáo của chúng tôi. '
          }
        ]
      },
      {
        id: '2',
        title: 'Định nghĩa',
        sub_content: [
          {
            id: '2.1',
            title:
              'Quảng cáo: Là việc sử dụng các phương tiện nhằm giới thiệu đến công chúng sản phẩm, hàng hóa, dịch vụ có mục đích sinh lợi; sản phẩm, dịch vụ không có mục đích sinh lợi; tổ chức, cá nhân kinh doanh sản phẩm, hàng hóa, dịch vụ được giới thiệu, trừ tin thời sự; chính sách xã hội; thông tin cá nhân.'
          },
          {
            id: '2.2',
            title:
              'Người quảng cáo: Là tổ chức, cá nhân có yêu cầu quảng cáo sản phẩm, hàng hóa, dịch vụ của mình hoặc bản thân tổ chức, cá nhân đó.'
          },
          {
            id: '2.3',
            title:
              'Quảng cáo tin nhắn: Là hình thức hỗ trợ nhà quảng cáo tương tác trực tiếp với khách hàng tiềm năng qua tin nhắn hộp thoại trên EMSO.'
          },
          {
            id: '2.4',
            title:
              'Trang đích: Là 1 liên kết mà Người dùng sẽ được chuyển đến sau khi thực hiện thao tác nhấp vào kết quả tìm kiếm được tối ưu hóa bởi công cụ tìm kiếm, tiếp thị quảng cáo, email tiếp thị và quảng cáo trực tuyến.'
          },
          {
            id: '2.5',
            title:
              'Đường dẫn URL: Là địa chỉ hay đường dẫn có mục đích tham chiếu đến các trang tài nguyên trên Internet. Mọi tài nguyên hoạt động dựa trên nền tảng Internet đều có riêng cho mình một đường dẫn URL.'
          }
        ]
      },
      {
        id: '3',
        title: 'Phạm vi điều chỉnh',
        sub_content: [
          {
            id: '3.1',
            title:
              'Chính sách này áp dụng cho tất cả các quảng cáo và nội dung thương mại xuất hiện trên Nền tảng EMSO.'
          },
          {
            id: '3.2',
            title:
              'Chính sách này áp dụng cho tất cả Người dùng sử dụng Quảng cáo trên nền tảng Mạng xã hội EMSO.'
          }
        ]
      },
      {
        id: '4',
        title: 'Nguyên tắc chung',
        sub_content: [
          {
            id: '4.1',
            title:
              'Nhà quảng cáo chịu trách nhiệm hiểu, tuân thủ tất cả các luật và quy định hiện hành của Chính Sách Quảng Cáo và các chính sách khác của EMSO.'
          },
          {
            id: '4.2',
            title:
              'EMSO không sử dụng dữ liệu cá nhân nhạy cảm để phục vụ mục đích quảng cáo.'
          },
          {
            id: '4.3',
            title:
              'EMSO bảo lưu quyền từ chối, phê duyệt hoặc xóa bỏ mọi quảng cáo vi bất kỳ lý do gì, theo quyết định riêng của chúng tôi.'
          },
          {
            id: '4.4',
            title:
              'EMSO tôn trọng tính đa dạng, cùng với đó là những nỗ lực bảo vệ Người dùng Nền tảng EMSO.'
          },
          {
            id: '4.5',
            title:
              'Những chính sách này có thể thay đổi bất cứ khi nào mà không cần thông báo.'
          }
        ]
      },
      {
        id: '5',
        title: 'Chính sách và quy trình duyệt quảng cáo',
        sub_content: [
          {
            id: '5.1',
            title: 'Quá trình xem xét quảng cáo',
            sub_content_child: [
              {
                title:
                  'Trước khi hiển thị trên EMSO, quảng cáo sẽ được xem xét để đảm bảo tuân thủ Chính Sách Quảng Cáo của EMSO. Thông thường, hầu hết quảng cáo được xem xét trong vòng 24 giờ. Trong một số trường hợp, có thể mất nhiều thời gian hơn.'
              },
              {
                title:
                  'Trong quá trình xét duyệt quảng cáo, ngoài nội dung và hình ảnh quảng cáo, chúng tôi sẽ kiểm tra nội dung trong trang đích quảng cáo dẫn đến, đối tượng của quảng cáo. Quảng cáo của bạn có thể không được phê duyệt nếu trang đích không hoạt động, bị nghi ngờ có chứa virus/phần mềm độc hại, nội dung trang đích không phù hợp với sản phẩm/dịch vụ được quảng bá trong quảng cáo hoặc không tuân thủ đầy đủ các quy định của Chính Sách Quảng Cáo của EMSO và/hoặc quy định của pháp luật có liên quan.'
              },
              {
                title:
                  'Sau khi quảng cáo gửi duyệt được phê duyệt thành công, hệ thống sẽ bắt đầu phân phối quảng cáo và Người quảng cáo có thể kiểm tra các kết quả và chi phí trong quản lý chiến dịch.'
              }
            ]
          },
          {
            id: '5.2',
            title: 'Các bước cần thực hiện nếu không được phê duyệt',
            sub_content_child: [
              {
                title:
                  'Nếu quảng cáo không được phê duyệt do không tuân thủ đầy đủ chính sách của chúng tôi, Người quảng cáo có thể chỉnh sửa quảng cáo và gửi lại để xét duyệt.'
              },
              {
                title:
                  'Nếu không thể chỉnh sửa quảng cáo hoặc cảm thấy quảng cáo không được phê duyệt do nhầm lẫn, bạn có thể khiếu nại qua các dịch vụ hỗ trợ của chúng tôi.'
              }
            ]
          },
          {
            id: '5.3',
            title: 'Tiếng nói, chữ viết trong quảng cáo',
            sub_content_child: [
              {
                title: (
                  <>
                    <span>
                      Trong các sản phẩm quảng cáo phải có nội dung thể hiện
                      bằng Tiếng Việt, trừ những trường hợp sau:
                    </span>
                    <ul
                      style={{
                        width: '95%',
                        marginLeft: '15px',
                        listStyle: 'lower-alpha'
                      }}
                    >
                      <li>
                        Nhãn hiệu hàng hóa, khẩu hiệu, thương hiệu, tên riêng
                        bằng tiếng nước ngoài hoặc các từ ngữ đã được quốc tế
                        hóa không thể thay thế bằng tiếng Việt
                      </li>
                      <li>
                        Sách, báo, trang thông tin điện tử và các ấn phẩm được
                        phép xuất bản bằng tiếng dân tộc thiểu số Việt Nam,
                        tiếng nước ngoài; chương trình phát thanh, truyền hình
                        bằng tiếng dân tộc thiểu số Việt Nam, tiếng nước ngoài.
                      </li>
                    </ul>
                  </>
                )
              },
              {
                title:
                  'Trong trường hợp sử dụng cả tiếng Việt, tiếng nước ngoài trên cùng một sản phẩm quảng cáo thì khổ chữ nước ngoài không được quá ba phần tư khổ chữ tiếng Việt và phải đặt bên bên dưới chữ tiếng Việt.'
              }
            ]
          }
        ]
      },
      {
        id: '6',
        title: 'Danh sách sản phẩm/dịch vụ bị cấm và hạn chế',
        sub_content: [
          {
            id: '6.1',
            title: 'Danh sách sản phẩm và dịch vụ cấm quảng cáo',
            sub_content_child: [
              {
                title: 'Các loại thức uống có nồng độ cồn từ 15 độ trở lên.'
              },
              {
                title:
                  'Sản phẩm sữa thay thế sữa mẹ dùng cho trẻ dưới 24 tháng tuổi, sản phẩm dinh dưỡng bổ sung dùng cho trẻ dưới 06 tháng tuổi, bình bú và vú ngậm nhân tạo.'
              },
              {
                title: 'Thuốc trái phép, thuốc theo toa hoặc thuốc kích thích.'
              },
              {
                title:
                  'Thuốc kê đơn; thuốc không kê đơn nhưng được cơ quan nhà nước có thẩm quyền khuyến cáo hạn chế sử dụng hoặc sử dụng có sự giám sát của thầy thuốc.'
              },
              {
                title:
                  'Các loại sản phẩm, hàng hóa có tính chất kích dục. Đồ chơi tình dục hoặc các sản phẩm tập trung vào khoái cảm tình dục (bao cao su tăng khoái cảm, gel bôi trơn, nước hoa kích thích hưng phấn…).'
              },
              {
                title:
                  'Các sản phẩm hoặc dịch vụ người lớn (ngoại trừ quảng cáo về kế hoạch hóa gia đình và tránh thai).'
              },
              {
                title: 'Sản phẩm thuốc lá và liên quan đến thuốc lá.'
              },
              {
                title:
                  'Vũ khí, đạn dược, chất gây cháy nổ và các loại sản phẩm, hàng hóa có tính chất kích động bạo lực.'
              },
              {
                title:
                  'Các dịch vụ, ấn bản phẩm (sách, báo, trò chơi điện tử, trang thông tin điện tử…) không có giấy phép phát hành.'
              },
              {
                title:
                  'Thiết bị, phần mềm ngụy trang dùng để ghi âm, ghi hình khi chưa được cấp hoặc bị thu hồi Giấy chứng nhận đủ điều kiện về an ninh, trật tự.'
              },
              {
                title:
                  'Sản phẩm liên quan đến thực vật rừng, động vật rừng nguy cấp, quý, hiếm.'
              },
              {
                title:
                  'Dịch vụ kinh doanh, cung ứng dịch vụ vàng và ngoại hối trong nước và nước ngoài mà chưa được Ngân hàng Nhà nước Việt Nam chấp thuận bằng văn bản.'
              },
              {
                title:
                  'Các sản phẩm và dịch vụ tài chính có các cách quảng cáo gây nhầm lẫn hoặc lừa đảo, chẳng hạn như quyền chọn nhị phân, phát hành tiền ảo lần đầu tiên ra công chúng, hoặc các vấn đề về đồng tiền ảo nói chung, đấu giá kiểu thầu hoặc các mô hình kinh doanh tương tự khác.'
              },
              {
                title:
                  'Quảng cáo quảng bá mô hình kinh doanh kiếm lời nhanh mà chỉ phải đầu tư ít một cách bất hợp lý, bao gồm cơ hội tiếp thị đa cấp. Quảng cáo quảng bá cơ hội thu nhập nhưng không mô tả đầy đủ mô hình kinh doanh hoặc sản phẩm liên quan và không yêu cầu nhiều nhưng hứa hẹn mức thù lao cao một cách bất hợp lý.'
              },
              {
                title:
                  'Các trò chơi có tính may rủi (Quảng cáo quảng bá cá cược thể thao, bingo hoặc poker, bet.).'
              },
              {
                title:
                  'Các sản phẩm hàng giả, hàng nhái làm cho người dùng nhầm lẫn với nhãn hiệu nổi tiếng đang có trên thị trường.'
              },
              {
                title:
                  'Các sản phẩm cạnh tranh trực tiếp với EMSO, hoặc cạnh tranh trực tiếp với các công cụ trong hệ thống EMSO.'
              },
              {
                title: 'Các sản phẩm có tính chất mê tín dị đoan.'
              },
              {
                title:
                  'Các sản phẩm, hàng hóa, dịch vụ cấm quảng cáo khác do Chính phủ quy định khi có phát sinh trên thực tế.'
              }
            ]
          },
          {
            id: '6.2',
            title: 'Các trường hợp ngoại lệ',
            sub_content_child: [
              {
                title: (
                  <>
                    <span>
                      Ngoài một số nội dung/sản phẩm bị cấm quảng cáo, các sản
                      phẩm sau đây vẫn được phép quảng cáo trên Nền tảng EMSO,
                      nhưng kèm theo các quy định và chế tài được quy định cụ
                      thể bên dưới, bao gồm nhưng không giới hạn:
                    </span>
                    <ul
                      style={{
                        width: '95%',
                        marginLeft: '15px',
                        listStyle: 'lower-alpha'
                      }}
                    >
                      <li>
                        Quảng cáo thuốc, rượu/ bia, xổ số chỉ được nhắm chọn mục
                        tiêu trên 18 tuổi.
                      </li>
                      <li>
                        <span>Quảng cáo thực phẩm chức năng:</span>
                        <ul>
                          <li>
                            Quảng cáo quảng bá thực phẩm chức năng bổ sung dùng
                            để tăng giảm cân chỉ có thể nhắm mục tiêu những
                            người dùng từ 18 tuổi trở lên.
                          </li>
                          <li>
                            Quảng cáo thực phẩm chức năng sinh lý chỉ có thể
                            nhắm mục tiêu những người dùng từ 18 tuổi trở lên và
                            phải được EMSO cho phép trước bằng văn bản.
                          </li>
                        </ul>
                      </li>
                      <li>
                        Đối với các sản phẩm quảng cáo các loại thức uống có
                        nồng độ cồn dưới 15 độ cần cung cấp thêm thông tin về
                        nồng độ cồn của sản phẩm trong phần giấy phép đính kèm.
                      </li>
                      <li>
                        Quảng cáo dịch vụ hẹn hò: Quảng cáo quảng bá cho các
                        dịch vụ hẹn hò trực tuyến cần giấy phép thiết lập mạng
                        xã hội. Những quảng cáo này phải tuân thủ các yêu cầu
                        nhắm mục tiêu hẹn hò phù hợp với quy định của pháp luật
                        và thuần phong mỹ tục Việt Nam.
                      </li>
                      <li>
                        Nhà thuốc trực tuyến: Chỉ được phép quảng cáo nhà thuốc
                        trực tuyến và ngoại tuyến khi được cho phép trước bằng
                        văn bản.
                      </li>
                      <li>
                        Đối với quảng cáo trong lĩnh vực tài chính – ngân hàng,
                        quỹ đầu tư và tín dụng, quảng cáo chỉ được phép nhắm đến
                        đối tượng trên 18 tuổi theo luật hiện hành.
                      </li>
                      <li>
                        Đối với quảng cáo thuộc sản phẩm, dịch vụ dành cho một
                        nhóm đối tượng nhất định theo giới tính, EMSO khuyến
                        khích chỉ nên nhắm đến đối tượng mục tiêu sử dụng sản
                        phẩm, dịch vụ đó
                      </li>
                    </ul>
                  </>
                )
              }
            ]
          }
        ]
      },
      {
        id: '7',
        title: 'Điều kiện quảng cáo',
        sub_content: [
          {
            id: '7.1',
            title:
              'Quảng cáo về hoạt động kinh doanh hàng hóa, dịch vụ phải có giấy chứng nhận đăng ký kinh doanh.'
          },
          {
            id: '7.2',
            title:
              'Quảng cáo cho các loại sản phẩm, hàng hóa, dịch vụ phải có các tài liệu chứng minh về sự hợp chuẩn, hợp quy của sản phẩm, hàng hóa, dịch vụ theo quy định của pháp luật.'
          },
          {
            id: '7.3',
            title:
              'Quảng cáo tài sản mà pháp luật quy định tài sản đó phải có giấy chứng nhận quyền sở hữu hoặc quyền sử dụng thì phải có giấy chứng nhận quyền sở hữu hoặc quyền sử dụng tài sản.'
          },
          {
            id: '7.4',
            title: (
              <>
                <span>
                  Quảng cáo cho sản phẩm, hàng hóa, dịch vụ đặc biệt phải đảm
                  bảo các điều kiện sau đây:
                </span>
                <TableContainer>
                  <Table style={tableStyle} aria-label="simple table">
                    <TableHead>
                      <TableRow>
                        <TableCell align="center" style={cellStyle}>
                          STT
                        </TableCell>
                        <TableCell align="center" style={cellStyle}>
                          Sản phẩm
                        </TableCell>
                        <TableCell align="center" style={cellStyle}>
                          Giấy phép yêu cầu
                        </TableCell>
                        <TableCell align="center" style={cellStyle}>
                          Nội dung quảng cáo bắt buộc
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {rows.map(row => (
                        <TableRow
                          key={row.stt}
                          sx={{
                            '&:last-child td, &:last-child th': { border: 0 }
                          }}
                        >
                          <TableCell
                            component="th"
                            scope="row"
                            align="left"
                            style={cellStyle}
                            sx={{ width: 'fit-content' }}
                          >
                            {row.stt}
                          </TableCell>
                          <TableCell
                            component="th"
                            scope="row"
                            align="left"
                            style={cellStyle}
                          >
                            {row.product}
                          </TableCell>
                          <TableCell align="left" style={cellStyle}>
                            {row.license}
                          </TableCell>
                          <TableCell align="left" style={cellStyle}>
                            {row.contentReport}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            )
          }
        ]
      },
      {
        id: '8',
        title: 'Quy định về nội dung quảng cáo',
        sub_content: [
          {
            id: '8.1',
            title: 'Phạm vi áp dụng',
            main_content: 'Quy định về nội dung quảng cáo được áp dụng với:',
            sub_content_child: [
              {
                title:
                  'Phần chữ nằm trên quảng cáo, bao gồm tiêu đề, chú thích, mô tả và thông tin thêm.'
              },
              {
                title: 'Nội dung trong trang đích quảng cáo.'
              }
            ]
          },
          {
            id: '8.2',
            title: 'Nội dung cấm trong hoạt động quảng cáo',
            sub_content_child: [
              {
                title:
                  'Quảng cáo những sản phẩm, quảng cáo, dịch vụ quy định tại khoản 6.1 Điều 6 của Chính sách này.'
              },
              {
                title:
                  'Quảng cáo làm tiết lộ bí mật nhà nước, phương hại đến độc lập, chủ quyền quốc gia, an ninh, quốc phòng'
              },
              {
                title:
                  'Quảng cáo thiếu thẩm mỹ, trái với truyền thống lịch sử, văn hóa, đạo đức, thuần phong mỹ tục Việt Nam.'
              },
              {
                title:
                  'Quảng cáo làm ảnh hưởng đến mỹ quan đô thị, trật tự an toàn giao thông, an toàn xã hội.'
              },
              {
                title:
                  'Quảng cáo gây ảnh hưởng xấu đến sự tôn nghiêm đối với Quốc kỳ, Quốc huy, Quốc ca, Đảng kỳ, anh hùng dân tộc, danh nhân văn hóa, lãnh tụ, lãnh đạo Đảng, Nhà nước.'
              },
              {
                title:
                  'Quảng cáo có tính chất kỳ thị dân tộc, phân biệt chủng tộc, xâm phạm tự do tín ngưỡng, tôn giáo, định kiến về giới, về người khuyết tật.'
              },
              {
                title:
                  'Quảng cáo xúc phạm uy tín, danh dự, nhân phẩm của tổ chức, cá nhân.'
              },
              {
                title:
                  'Quảng cáo có sử dụng hình ảnh, lời nói, chữ viết của cá nhân khi chưa được cá nhân đó đồng ý, trừ trường hợp được pháp luật cho phép.'
              },
              {
                title:
                  'Quảng cáo không đúng hoặc gây nhầm lẫn về khả năng kinh doanh, khả năng cung cấp sản phẩm, hàng hóa, dịch vụ của tổ chức, cá nhân kinh doanh sản phẩm, hàng hóa, dịch vụ; về số lượng, chất lượng, giá, công dụng, kiểu dáng, bao bì, nhãn hiệu, xuất xứ, chủng loại, phương thức phục vụ, thời hạn bảo hành của sản phẩm, hàng hoá, dịch vụ đã đăng ký hoặc đã được công bố.'
              },
              {
                title:
                  'Quảng cáo bằng việc sử dụng phương pháp so sánh trực tiếp về giá cả, chất lượng, hiệu quả sử dụng sản phẩm, hàng hóa, dịch vụ của mình với giá cả, chất lượng, hiệu quả sử dụng sản phẩm, hàng hóa, dịch vụ cùng loại của tổ chức, cá nhân khác.'
              },
              {
                title:
                  'Quảng cáo có sử dụng các từ ngữ “nhất”, “duy nhất”, “tốt nhất”, “số một” hoặc từ ngữ có ý nghĩa tương tự mà không có tài liệu hợp pháp chứng minh theo quy định của Bộ Văn hóa, Thể thao và Du lịch.'
              },
              {
                title:
                  'Quảng cáo có nội dung cạnh tranh không lành mạnh theo quy định của pháp luật về cạnh tranh.'
              },
              {
                title: 'Quảng cáo vi phạm pháp luật về sở hữu trí tuệ.'
              },
              {
                title:
                  'Quảng cáo tạo cho trẻ em có suy nghĩ, lời nói, hành động trái với đạo đức, thuần phong mỹ tục; gây ảnh hưởng xấu đến sức khỏe, an toàn hoặc sự phát triển bình thường của trẻ em.'
              },
              {
                title:
                  'Ép buộc cơ quan, tổ chức, cá nhân thực hiện quảng cáo hoặc tiếp nhận quảng cáo trái ý muốn.'
              }
            ]
          },
          {
            id: '8.3',
            title: 'Quy định về Bản quyền',
            sub_content_child: [
              {
                title:
                  'Nội dung vi phạm quyền của bất kỳ bên thứ ba nào, bao gồm bản quyền, nhãn hiệu thương mại, quyền riêng tư, quyền công khai hoặc các quyền cá nhân hoặc sở hữu khác.'
              },
              {
                title:
                  'Các trang web hoặc phần mềm trái phép thu thập, sao chép hoặc cung cấp quyền truy cập vào nội dung có bản quyền.'
              },
              {
                title:
                  'Trang web hoặc ứng dụng hỗ trợ việc phân phối ngoại tuyến trái phép nội dung có bản quyền.'
              },
              {
                title:
                  'Quảng cáo các sản phẩm được mô tả là hàng nhái rẻ tiền, hàng nhái cao cấp, hàng nhái, sao chép, giả, giả mạo, hình ảnh bắt chước hoặc các cụm từ tương tự khi đề cập đến tên thương hiệu nhằm mạo nhận là sản phẩm chính hiệu của chủ sở hữu thương hiệu. Các sản phẩm bắt chước đặc điểm thương hiệu của nhãn hiệu hoặc sao chép chính sản phẩm (phần mềm, sách, tác phẩm nghệ thuật, phim…).'
              },
              {
                title:
                  'Quảng cáo có sử dụng hình ảnh, lời nói, chữ viết của cá nhân khi chưa được cá nhân đó đồng ý, trừ trường hợp được pháp luật cho phép.'
              }
            ]
          }
        ]
      },
      {
        id: '9',
        title: 'Quy định về hình ảnh quảng cáo',
        sub_content: [
          {
            id: '9.1',
            title: 'Quy định về chất lượng hình ảnh',
            sub_content_child: [
              {
                title:
                  'Hình banner và logo phải rõ ràng dễ nhận biết, chữ trong hình dễ đọc, không duyệt các quảng cáo có hình ảnh mờ, chữ quá nhỏ, không thể nhận ra được.'
              },
              {
                title:
                  'Banner quảng cáo phải thể hiện rõ công ty, sản phẩm, dịch vụ hoặc thương hiệu đang được quảng cáo.'
              },
              {
                title:
                  'Hình ảnh phải có liên quan và phù hợp với sản phẩm hoặc dịch vụ được quảng cáo.'
              },
              {
                title:
                  'Không đăng các hình ảnh quảng cáo gây nhầm lẫn cho người dùng về thành phần, chất lượng sản phẩm đang được quảng cáo.'
              },
              {
                title:
                  'Không được sử dụng các hình ảnh gây chấn động hoặc gây sợ hãi, hình ảnh chứa hoặc khơi gợi các từ ngữ, nội dung phản cảm, bạo lực, không thân thiện với bất kỳ nhóm dùng nào.'
              },
              {
                title:
                  'Hình ảnh không được gợi dục quá mức, ngụ ý khỏa thân hoặc tập trung một cách không cần thiết vào các bộ phận cơ thể, hình ảnh mô tả con người ở tư thế khiêu dâm, các hoạt động khêu gợi hoặc kích thích quá mức.'
              },
              {
                title:
                  'Không sử dụng hình ảnh người bệnh, chứng bệnh một cách không sạch sẽ, gây cảm giác tiêu cực cho người xem.'
              }
            ]
          },
          {
            id: '9.2',
            title: 'Quy định về nội dung hình ảnh',
            sub_content_child: [
              {
                title:
                  'Không được sử dụng logo của Bộ Y tế, logo các cơ quan chính phủ, logo chứng nhận sản phẩm chính hãng, hàng Việt Nam chất lượng cao mà không có giấy phép.'
              },
              {
                title:
                  'Không được sử dụng hình ảnh chụp giấy tờ, văn bản hành chính trên hình ảnh quảng cáo, bao gồm: Giấy chứng nhận quyền sử dụng đất (sổ đỏ), các loại giấy tờ từ cơ quan Nhà nước, giấy phép liên quan đến sản phẩm (Giấy xác nhận nội dung quảng cáo, giấy công bố, giấy an toàn vệ sinh thực phẩm…), thẻ bảo hiểm y tế, hợp đồng, và các loại giấy tờ tương tự khác.'
              },
              {
                title:
                  'Không sử dụng hình ảnh của lá cờ Việt Nam hoặc bản đồ hoặc tiền Việt Nam.'
              },
              {
                title:
                  'Hình ảnh không được khai thác các vấn đề chính sách, giới tính, tôn giáo, tình dục hoặc các vấn đề nhạy cảm khác.'
              },
              {
                title: 'Không dùng ảnh quân nhân, chính trị.'
              },
              {
                title:
                  'Không được sử dụng hình ảnh chứa kết quả bất ngờ, không thể xảy ra.'
              },
              {
                title:
                  'Không được sử dụng các hình ảnh mồ mả, nghĩa trang, bia mộ hoặc những hình ảnh tương tự.'
              },
              {
                title:
                  'Không được sử dụng hình ảnh thuốc lá, khói thuốc lá, thuốc lá điện tử và các dạng thuốc lá khác.'
              },
              {
                title:
                  'Không sử dụng hình ảnh kim tiêm, ống chích, dao kéo, vũ khí.'
              },
              {
                title:
                  'Không dùng phần miêu tả của quảng cáo vào phần hình của quảng cáo.'
              },
              {
                title: 'Hình ảnh không được chứa các mã QR.'
              },
              {
                title: (
                  <>
                    <span>
                      Hình ảnh quảng cáo không được đánh lừa người dùng click
                      chuột:
                    </span>
                    <ul
                      style={{
                        listStyle: 'lower-alpha',
                        width: '90%',
                        marginLeft: '30px',
                        textAlign: 'justify'
                      }}
                    >
                      <li>
                        Hình ảnh làm giả nút bấm play video, nút tắt quảng cáo,
                        nút di chuyển hình hoặc thành phần trang web mà không có
                        tác dụng
                      </li>
                      <li>
                        Hình ảnh bắt chước hoặc giống hộp thoại hay thông báo
                        lỗi của Windows, Mac, Unix, hoặc hệ điều hành khác.
                      </li>
                    </ul>
                  </>
                )
              }
            ]
          },
          {
            id: '9.3',
            title: 'Đối với hình ảnh quảng cáo thuốc',
            main_content: 'Hình ảnh cấm sử dụng trong quảng cáo thuốc bao gồm:',
            sub_content_child: [
              {
                title: 'Hình ảnh người bệnh'
              },
              {
                title:
                  'Sơ đồ tác dụng của thuốc mà chưa được nghiên cứu, đánh giá'
              },
              {
                title: 'Hình ảnh, tên của thầy thuốc để giới thiệu thuốc.'
              }
            ]
          },
          {
            id: '9.4',
            title:
              'Đối với quảng cáo thực phẩm chức năng, mỹ phẩm và sản phẩm dinh dưỡng cho trẻ nhỏ:',
            sub_content_child: [
              {
                title: 'Phải miêu tả rõ chức năng của sản phẩm'
              },
              {
                title:
                  'Đối với Thực phẩm chức năng, phải có dòng chữ “Sản phẩm này không phải là thuốc, không có tác dụng thay thế thuốc” ở phần thông tin hình hoặc chữ của sản phẩm rõ ràng, dễ thấy'
              },
              {
                title:
                  'Đối với Thực phẩm chức năng, không được phép có các từ ngữ hoặc hình ảnh miêu tả sản phẩm như là thuốc, sản phẩm có công dụng như thuốc hoặc có tác dụng thay thế thuốc'
              },
              {
                title:
                  'Không sử dụng hình ảnh, thiết bị, trang phục, tên, bệnh án, thư tín của các đơn vị, cơ sở y tế, bác sỹ, dược sỹ, nhân viên y tế, thư cảm ơn của người bệnh, bài viết của bác sỹ, dược sỹ, nhân viên y tế để quảng cáo thực phẩm chức năng, mỹ phẩm và sản phẩm dinh dưỡng dùng cho trẻ đến 36 tháng tuổi không thuộc trường hợp cấm quảng cáo.'
              }
            ]
          },
          {
            id: '9.5',
            title: 'Quy định về bản quyền hình ảnh',
            sub_content_child: [
              {
                title: (
                  <>
                    <span>
                      Đối với việc sử dụng hình ảnh nhân vật với mục đích quảng
                      cáo sản phẩm/dịch vụ. EMSO chỉ chấp nhận sử dụng hình ảnh:
                    </span>
                    <ul
                      style={{
                        listStyle: 'lower-alpha',
                        width: '90%',
                        marginLeft: '30px',
                        textAlign: 'justify'
                      }}
                    >
                      <li>
                        Hình ảnh có sự cho phép hoặc thỏa thuận bằng văn bản
                        hoặc hợp đồng có tính pháp lý cho phép Nhà quảng cáo sử
                        dụng hình ảnh.
                      </li>
                      <li>
                        Hình ảnh trẻ em cần có sự đồng ý của phụ huynh hoặc
                        người giám hộ.
                      </li>
                    </ul>
                  </>
                )
              },
              {
                title:
                  'Không được sử dụng các hình ảnh của nhãn hiệu/thương hiệu khác để quảng cáo cho sản phẩm của mình mà không có giấy phép phân phối hoặc giấy phép sử dụng hình ảnh'
              },
              {
                title:
                  'Không sử dụng hình ảnh hoặc chữ trên ảnh có nội dung trực tiếp hoặc gián tiếp so sánh hoặc cạnh tranh không lành mạnh với các sản phẩm khác.'
              }
            ]
          }
        ]
      },
      {
        id: '10',
        title: 'Quy định về nội dung trang đích',
        sub_content: [
          {
            id: '10.1',
            title: 'Quy định kỹ thuật của trang đích',
            main_content: 'Trang đích không được phép có những lỗi sau:',
            sub_content_child: [
              {
                title:
                  'Trang đích chưa hoàn thiện: Trang web lỗi đang được xây dựng.'
              },
              {
                title: 'Trang đích là tệp PDF hoặc JPEG.'
              },
              {
                title:
                  'Trang đích không hoạt động, hoặc ngăn cản người dùng điều hướng/thoát ra khỏi trang.'
              },
              {
                title:
                  'Trang đích tự động kích hoạt tải xuống trực tiếp từ quảng cáo hoặc dẫn đến một địa chỉ email hoặc một tệp.'
              },
              {
                title:
                  'Trang đích yêu cầu người dùng tải xuống các chương trình hoặc phần mềm bổ sung để truy cập nội dung trang.'
              },
              {
                title:
                  'Chuyển hướng từ URL cuối cùng đưa người dùng đến tên miền khác.'
              },
              {
                title:
                  'Chuyển hướng mọi người đến một nhóm đóng hoặc bí mật của một nền tảng khác.'
              },
              {
                title:
                  'Các trang đích yêu cầu người dùng phải đăng nhập hoặc phải có tài khoản để có thể tương tác với các thành phần trên trang đích.'
              },
              {
                title:
                  'Trang đích chưa phần mềm gián điệp, phần mềm độc hại hoặc bất kỳ phần mềm nào dẫn đến trải nghiệm không mong muốn hoặc lừa bịp.'
              },
              {
                title:
                  'Dẫn link đến trang đích tự động tải xuống trực tiếp ứng dụng hoặc tập tin độc hại.'
              }
            ]
          },
          {
            id: '10.2',
            title: 'Quy định về đường dẫn URL và tên miền quảng cáo',
            main_content:
              'Đường dẫn URL và tên miền trang đích không được phép có những lỗi sau:',
            sub_content_child: [
              {
                title: 'URL không tuân thủ cú pháp chuẩn.'
              },
              {
                title: 'Sử dụng địa chỉ IP làm URL hiển thị.'
              },
              {
                title:
                  'URL hiển thị sử dụng ký tự không được chấp nhận. Ví dụ: Các ký tự như !, *, #, _, @.'
              },
              {
                title:
                  'Tên miền làm giả, bắt chước hoặc giống với các tên miền của các trang tin, trang báo.'
              },
              {
                title:
                  'Đối với các tên miền có nhắc đến các nhãn hàng hiệu, nhãn hàng nổi tiếng; hoặc tên viết tắt của các nhãn hiệu trên, cần có giấy phép chứng minh ủy quyền sử dụng/ mua bán của các nhãn hiệu đó.'
              },
              {
                title:
                  'Tên miền sử dụng các từ ngữ không phù hợp với thuần phong mỹ tục'
              },
              {
                title: 'Tên miền không được là nội dung có dấu.'
              }
            ]
          },
          {
            id: '10.3',
            title: 'Quy định về nội dung quảng cáo trên trang đích',
            main_content:
              'Ngoài việc tuân thủ các quy định tại Điều 8 Quy định về nội dung quảng cáo, trang đích còn không được phép có những lỗi sau:',
            sub_content_child: [
              {
                title:
                  'Trang đích không khớp với sản phẩm hoặc dịch vụ được quảng bá trong quảng cáo.'
              },
              {
                title:
                  'Trên trang đích dẫn đến làm giả hoặc có các thành phần giả các trang tin, trang báo, các chuyên trang.'
              },
              {
                title:
                  'Trên trang đích dùng để bán hàng, bán sản phẩm hoặc giới thiệu dịch vụ mà không ghi rõ các thông tin bao gồm: Thông tin liên lạc của công ty, cửa hàng hoặc nhãn hiệu; Thông tin sản phẩm, ngành hàng.'
              },
              {
                title:
                  'Trong trường hợp trang đích là nền tảng phân phối ứng dụng nội dung thiếu: Thông tin như được yêu cầu với một trang đích thông thường, hoặc dẫn link về website chính thức với đầy đủ thông tin được yêu cầu.'
              },
              {
                title:
                  'Trang đích có hiển thị quảng cáo nhằm thu phí quảng cáo từ bên thứ 3, không thuộc phạm vi kinh doanh chính thức của khách hàng.'
              },
              {
                title: 'Trang đích có nội dung chính trị, chống phá nhà nước.'
              }
            ]
          }
        ]
      },
      {
        id: '11',
        title: 'Quy định về sử dụng quảng cáo tin nhắn',
        sub_content: [
          {
            id: '11.1',
            title:
              'Để đảm bảo trải nghiệm cho Người dùng, EMSO chỉ duyệt những quảng cáo sử dụng quảng cáo tin nhắn với nội dung, mục đích phù hợp với chức năng tương tác, tư vấn khách hàng tiềm năng của quảng cáo tin nhắn.'
          },
          {
            id: '11.2',
            title:
              'Nội dung trong Quảng cáo tin nhắn phải liên quan và phù hợp với sản phẩm, dịch vụ được quảng bá trong quảng cáo. '
          },
          {
            id: '11.3',
            title:
              'Nội dung của tin nhắn bắt đầu, các câu hỏi và câu trả lời có sẵn trong “Quảng cáo tin nhắn” không quảng cáo các Sản phẩm nằm trong Danh sách Sản phẩm bị cấm quảng cáo tại: Điều 6, tuân thủ các quy định về Điều kiện Quảng cáo tại Điều 7, không được vi phạm các quy định về Nội dung quảng cáo tại Điều 8 và không vi phạm các quy định về Hình ảnh quảng cáo tại Điều 9 Chính Sách Quảng Cáo của Nền tảng EMSO.'
          }
        ]
      },
      {
        id: '12',
        title: 'Quy định về xác thực nhà quảng cáo',
        sub_content: [
          {
            id: '12.1',
            title:
              'Các trường hợp yêu cầu bắt buộc xác thực Nhà quảng cáo Nhà quảng cáo nếu nhận được thông báo yêu cầu bắt buộc xác thực sẽ phải hoàn tất chương trình xác thực trong vòng 7 ngày kể từ thời điểm nhận thông báo. Các trường hợp bắt buộc thực hiện xác thực bao gồm:',
            sub_content_child: [
              {
                title:
                  'Quảng cáo bị người dùng báo cáo vi phạm bán hàng giả, hàng nhái hoặc lừa đảo thương hiệu.'
              },
              {
                title:
                  'Quảng cáo bị người dùng khiếu nại vi phạm sử dụng tài sản trí tuệ, hình ảnh, chữ viết, lời nói không có sự cho phép của chủ sở hữu.'
              },
              {
                title:
                  'Quảng cáo bị người dùng khiếu nại vi phạm trong việc sử dụng tên miền vi phạm bản quyền.'
              },
              {
                title:
                  'Quảng cáo bị người dùng khiếu nại về chất lượng sản phẩm.'
              },
              {
                title:
                  'Các trường hợp khiếu nại và báo cáo vi phạm khác tùy theo mức độ nghiêm trọng mà EMSO xem xét yêu cầu bắt buộc xác thực.'
              }
            ]
          },
          {
            id: '12.2',
            title:
              'Các ngành hàng yêu cầu xác thực nhà quảng cáo để được chạy quảng cáo Đối với một số nhóm ngành hàng sau, nhà quảng cáo cần thực hiện xác thực để chạy quảng cáo.',
            sub_content_child: [
              {
                title: (
                  <>
                    <span>
                      Quảng cáo sản phẩm dịch vụ là hàng thương hiệu hoặc hàng
                      hóa giá trị cao mà trang đích quảng cáo chưa Đăng ký hoặc
                      Thông báo Bộ Công Thương:
                    </span>
                    <ul
                      style={{
                        listStyle: 'lower-alpha',
                        width: '90%',
                        marginLeft: '30px',
                        textAlign: 'justify'
                      }}
                    >
                      <li>Sản phẩm, hàng hóa chính hãng, hoặc</li>
                      <li>
                        Kinh doanh mua bán vàng trang sức, mỹ nghệ, đá quý (kim
                        cương, ruby, sapphire, emerald, các loại đá quý khác),
                        trang sức bạc, hoặc
                      </li>
                      <li>
                        Hàng hóa có giá trị đăng bán theo giá gốc từ 5 triệu
                        đồng trở lên trên một đơn vị sản phẩm.
                      </li>
                    </ul>
                  </>
                )
              },
              {
                title: 'Quảng cáo bất động sản hình thức góp vốn đầu tư.'
              },
              {
                title: 'Cơ quan nhà nước, cơ quan công an.'
              },
              {
                title:
                  'Các dịch vụ tài chính bao gồm dịch vụ cho vay, cấp tín dụng, tín chấp, hỗ trợ, tư vấn tài chính, cầm đồ, ngân hàng, cho thuê tài chính và các dịch vụ tài chính khác mà EMSO xem xét cần thiết yêu cầu xác thực.'
              },
              {
                title: 'Quảng cáo thuốc.'
              },
              {
                title: 'Quảng cáo nhà thuốc.'
              },
              {
                title: 'Quảng cáo thực phẩm chức năng.'
              },
              {
                title: 'Khóa học đầu tư chứng khoán.'
              },
              {
                title: 'Gọi dịch vụ điện thoại, sim, data.'
              },
              {
                title:
                  'Dịch vụ chuyển tiền bao gồm chuyển tiền trong nước, chuyển tiền quốc tế.'
              },
              {
                title: 'Công ty chứng khoán.'
              },
              {
                title: 'Thức uống có cồn.'
              },
              {
                title: 'Các hoạt động, dịch vụ thẩm mỹ.'
              }
            ]
          },
          {
            id: '12.3',
            title: 'Quy trình thực hiện',
            main_content:
              'Để xác thực được thuận tiện và nhanh chóng, nhà quảng cáo vui lòng thực hiện các bước xác thực dưới đây.',
            sub_content_child: [
              {
                title:
                  'Bước 1: Nhà quảng cáo truy cập vào đường link xác thực để thực hiện xác thực. '
              },
              {
                title: 'Bước 2: Cung cấp hình ảnh chụp 2 mặt CMND/CCCD'
              },
              {
                title:
                  'Bước 3: Chụp ảnh chân dung rõ mặt để xác thực thông tin cá nhân. Ảnh chụp phải trùng khớp với danh tính CMND/CCCD ở Bước 2.'
              }
            ],
            closing_content:
              'Sau khi tài khoản xác thực thành công, nhà quảng cáo sẽ nhận được thông báo xác thực thành công. Nếu cần bổ sung thêm thông tin hoặc xác thực không thành công, Nhà quảng cáo sẽ nhận được thông báo từ EMSO.'
          },
          {
            id: '12.4',
            title:
              'Các dịch vụ bị giới hạn nếu nhà quảng cáo không thực hiện chương trình xác thực',
            sub_content_child: [
              {
                title:
                  'Đối với các trường hợp bắt buộc thực hiện xác thực, sau 7 ngày kể từ thời điểm EMSO thông báo, tài khoản quảng cáo sẽ bị tạm ngưng cung cấp dịch vụ nếu nhà quảng cáo chưa thực hiện xác thực.'
              },
              {
                title:
                  'Tùy vào trường hợp bị ngưng cung cấp dịch vụ toàn bộ hoặc một phần, nhà quảng cáo vẫn có thể có quyền truy cập vào trang quản lý để xem các báo cáo, cũng như sử dụng các tính năng khác của quảng cáo như nạp tiền, tạo nhóm đối tượng quảng cáo.'
              },
              {
                title:
                  'Đối với trường hợp xác thực theo ngành hàng, theo lộ trình xác thực dành cho từng ngành hàng, các quảng cáo thuộc ngành hàng này sẽ không được phân phối cho tới khi nhà quảng cáo hoàn tất việc xác thực. Các quảng cáo thuộc các nhóm/ngành hàng yêu cầu xác thực sẽ vẫn được phân phối bình thường theo Chính Sách Quảng Cáo của EMSO.'
              },
              {
                title:
                  'Đối với các trường hợp EMSO bắt buộc thực hiện xác thực, nhà quảng cáo sẽ bị tạm ngưng cung cấp dịch vụ cho đến khi hoàn tất việc xác thực.'
              },
              {
                title:
                  'Trong trường hợp người dùng có thắc mắc, khiếu nại liên quan đến việc tạm ngưng cung cấp dịch vụ, vui lòng liên hệ đội ngũ chăm sóc khách hàng của EMSO. '
              }
            ]
          }
        ]
      },
      {
        id: '13',
        title: 'Xử lý hành vi vi phạm Chính Sách Quảng Cáo',
        sub_content: [
          {
            id: '13.1',
            title:
              'Trong trường hợp Người dùng vi phạm các quy định của Chính Sách Quảng Cáo của Nền tảng Mạng xã hội EMSO và các quy định về quảng cáo của pháp luật liên quan. Chúng tôi có quyền áp dụng các biện pháp chế tài phù hợp với tính chất, mức độ vi phạm của Người dùng. Các chế tài có thể bao gồm:',
            sub_content_child: [
              {
                title: 'Ẩn quảng cáo'
              },
              {
                title: 'Xóa, gỡ bỏ quảng cáo'
              },
              {
                title: 'Hạn chế quảng cáo'
              },
              {
                title: 'Tạm ngưng cung cấp dịch vụ quảng cáo'
              },
              {
                title: 'Đình chỉ và chấm dứt Tài khoản'
              }
            ]
          },
          {
            id: '13.2',
            title:
              'Trước khi thực hiện chế tài xử phạt, chúng tôi đều gửi thông báo trước đến Người dùng về hành vi vi phạm và mức độ ảnh hưởng của hành vi đó với cộng đồng người dùng trên Nền tảng Mạng xã hội EMSO.'
          },
          {
            id: '13.3',
            title:
              'Nếu người dùng phát hiện trên Nền tảng Mạng xã hội EMSO có hành vi vi phạm Chính Sách Quảng Cáo hoặc người dùng không đồng ý với biện pháp chế tài của chúng tôi, vui lòng liên hệ chúng tôi bằng cách gửi Khiếu nại theo Chính sách khiếu nại được quy định tại Điều 13 của Thỏa thuận Dịch vụ chung Không gian Thương mại của Nền tảng Mạng xã hội EMSO.'
          }
        ]
      },
      {
        id: '14',
        title: 'Giới hạn trách nhiệm',
        sub_content: [
          {
            id: '14.1',
            title:
              'EMSO không chịu trách nhiệm pháp lý cho bất kỳ thiệt hại hoặc tổn thất nào liên quan đến việc Người dùng chạy quảng cáo trên Nền tảng Mạng xã hội EMSO.'
          },
          {
            id: '14.2',
            title:
              'Tất cả nội dung quảng cáo Người dùng truy cập thông qua Nền tảng Mạng xã hội EMSO đều do Người dùng tự chịu rủi ro. Người dùng hoàn toàn chịu trách nhiệm về bất kỳ thiệt hại hay mất mát liên quan đến việc truy cập vào nội dung quảng cáo và hoạt động quảng cáo trên Nền tảng Mạng xã hội EMSO.'
          },
          {
            id: '14.3',
            title:
              'EMSO không tham gia vào các tranh chấp liên quan đến Quảng cáo giữa Người dùng với nhau hoặc giữa Người dùng với bên thứ ba.'
          }
        ]
      },
      {
        id: '15',
        title: 'Điều khoản áp dụng',
        sub_content: [
          {
            id: '15.1',
            title:
              'Chính Sách Quảng Cáo có hiệu lực kể từ khi Người dùng bắt đầu sử dụng dịch vụ của chúng tôi. Chúng tôi có quyền thay đổi các điều khoản mà không cần báo trước cho Người dùng. Nếu Người dùng tiếp tục sử dụng thì có nghĩa là Người dùng đã đồng ý và chấp thuận với các điều khoản mới mà chúng tôi ban hành.'
          },
          {
            id: '15.2',
            title:
              'Trong trường hợp phát sinh tranh chấp, Thỏa Thuận Dịch Vụ Chung, quy chế, chính sách có liên quan của EMSO sẽ là cơ sở để giải quyết tranh chấp, trên cơ sở thương lượng và đôi bên cùng có lợi.'
          }
        ]
      }
    ]
  }
];
