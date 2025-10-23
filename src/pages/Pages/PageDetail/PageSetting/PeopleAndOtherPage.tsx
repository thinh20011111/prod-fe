import React, { useEffect, useState } from 'react';
import { Typography, Theme, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { styled } from '@mui/material/styles';
import { boxShadow, buttonColor } from 'src/constants/styles';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import { getUserLikeFollowPage, blockUserPage } from 'src/apis/socialPages.api';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import InputSearch from 'src/components/Input/SocialInput/InputSearch';
import { convertISO8086toLDate } from 'src/common/string';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapHeader: {
    borderRadius: 10,
    padding: '0px 20px 0px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'start',
    margin: 30,
    width: '100%'
  },
  textHelp: {
    color: '#65676b',
    fontSize: 11,
    fontFamily: 'inherit'
  },
  noOptionsText: {
    fontSize: '15px',
    margin: '5px',
    display: 'flex',
    justifyContent: 'center',
    color: '#8a8d91'
  }
}));
const customCheckbox = (theme: Theme) => {
  return {
    '& .MuiCheckbox-root svg': {
      width: 18,
      height: 18,
      backgroundColor: 'transparent',
      borderRadius: 2
    },
    '& .MuiCheckbox-root svg path': {
      color: buttonColor.backgroundColor
    }
  };
};

const StyledDataGrid = styled(DataGrid)(({ theme }) => ({
  border: 0,
  color:
    theme.palette.mode === 'light'
      ? 'rgba(0,0,0,.85)'
      : 'rgba(255,255,255,0.85)',
  fontFamily: [
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    'Roboto',
    '"Helvetica Neue"',
    'Arial',
    'sans-serif',
    '"Apple Color Emoji"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"'
  ].join(','),
  WebkitFontSmoothing: 'auto',
  letterSpacing: 'normal',
  '& .MuiDataGrid-columnsContainer': {
    backgroundColor: theme.palette.mode === 'light' ? '#fafafa' : '#1d1d1d'
  },
  '& .MuiDataGrid-iconSeparator': {
    display: 'none'
  },
  '& .MuiDataGrid-columnHeader, .MuiDataGrid-cell': {
    borderRight: `1px solid ${
      theme.palette.mode === 'light' ? '#f0f0f0' : '#303030'
    }`
  },
  '& .MuiDataGrid-columnsContainer, .MuiDataGrid-cell': {
    borderBottom: `1px solid ${
      theme.palette.mode === 'light' ? '#f0f0f0' : '#303030'
    }`
  },
  '& .MuiDataGrid-cell': {
    color:
      theme.palette.mode === 'light'
        ? 'rgba(0,0,0,.85)'
        : 'rgba(255,255,255,0.65)'
  },
  '& .MuiPaginationItem-root': {
    borderRadius: 0
  },
  ...customCheckbox(theme)
}));

const PeopleAndOtherPage = (props: any) => {
  const classes = useStyles();
  const { pageInfo, id } = props;
  const [fieldFilter, setFieldFilter] = useState<string>('likes');
  const [rows, setRows] = useState<any>([]);
  const [listSelected, setListSelected] = useState<any>([]);
  const [keyword, setKeyword] = useState<any>(null);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const optionRoles = [
    {
      id: 'likes',
      label: 'Những người thích Trang này',

      action: () => setFieldFilter('likes'),
      checkbox: true
    },
    {
      id: 'follows',
      label: 'Những người theo dõi Trang này',
      action: () => setFieldFilter('follows'),
      checkbox: true
    },
    {
      id: 'blocks',
      label: 'Những người bị cấm trên Trang này',
      action: () => setFieldFilter('blocks'),
      checkbox: true
    }
  ];

  const handleBlockUnblockUserPage = async (action: any) => {
    try {
      let response = await blockUserPage(
        id,
        { target_account_ids: listSelected },
        action
      );
      if (response.status === 200) {
        if (action === 'unblocks') {
          setRows(prev => prev.filter(item => !listSelected.includes(item.id)));
        } else {
        }
        setOpenSnackbar(true);
        setNoti({
          code: response.status,
          message: action === 'blocks' ? 'Cấm thành công.' : 'Bỏ cấm thành công'
        });
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: error.response.status,
        message: 'Xảy ra lỗi trong quá trình xử lý.Vui lòng thử lại sau!'
      });
    }
  };
  const searchUserInteractPage = async (keyword: any) => {
    let response = await getUserLikeFollowPage(
      id,
      { keyword: keyword, excluded_page_account: true },
      fieldFilter
    );
    if (response.status === 200) {
      if (fieldFilter === 'likes') {
        setRows(
          response.data?.page_likes?.map((el: any) => {
            return {
              id: el?.account.id,
              display_name: el?.account.display_name,
              last_status_at: convertISO8086toLDate(el?.created_at)
            };
          })
        );
      } else if (fieldFilter === 'follows') {
        setRows(
          response.data?.page_follows?.map((el: any) => {
            return {
              id: el?.account.id,
              display_name: el?.account.display_name,
              last_status_at: convertISO8086toLDate(el?.created_at)
            };
          })
        );
      } else {
        setRows(
          response?.data.map((el: any) => {
            return {
              id: el?.target_account?.id,
              display_name: el?.target_account?.display_name,
              last_status_at: convertISO8086toLDate(el?.created_at),
              account_block: el?.account?.display_name
            };
          })
        );
      }
    }
  };

  let columns: GridColDef[] =
    fieldFilter !== 'blocks'
      ? [
          { field: 'display_name', headerName: 'Tên', flex: 5 },
          {
            field: 'last_status_at',
            headerName: 'Thời gian',
            flex: 1
          }
        ]
      : [
          { field: 'display_name', headerName: 'Tên', flex: 5 },
          {
            field: 'last_status_at',
            headerName: 'Thời gian',
            flex: 1
          },
          {
            field: 'account_block',
            headerName: 'Người chặn',
            flex: 3
          }
        ];

  useEffect(() => {
    if (id) {
      if (keyword) {
        searchUserInteractPage(keyword);
      } else {
        searchUserInteractPage(null);
      }
    }
  }, [keyword, id]);

  useEffect(() => {
    if (id) {
      searchUserInteractPage(keyword);
    }
  }, [fieldFilter]);

  return (
    <Box className={classes.root}>
      <Box
        className={classes.wrapHeader}
        sx={{ ...boxShadow, backgroundColor: 'background.primary' }}
      >
        <div
          style={{
            width: '100%',
            marginTop: '10px'
          }}
        >
          <Typography
            variant="h6"
            fontSize={20}
            sx={{
              margin: '20px 0px 10px',
              width: '100%',
              display: 'flex'
            }}
          >
            <b>Người và trang khác</b>
          </Typography>
          <Typography variant="caption">
            Đây là nơi hiển thị những người và Trang khác đã thích{' '}
            {pageInfo?.title}. Từ danh sách người thích Trang, hãy nhấp vào để
            xóa hoặc cấm ai đó khỏi danh sách này. Người bị cấm không thể đăng,
            bình luận, gửi tin nhắn hoặc thực hiện các hành động khác trên
            Trang.
          </Typography>
        </div>
        <div
          style={{
            width: '100%',
            marginTop: '0px',
            marginBottom: '20px'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              margin: '10px 0px',
              justifyContent: 'space-between'
            }}
          >
            <IconButtonOptions
              name={optionRoles.find((el: any) => el.id === fieldFilter)?.label}
              icon={
                <i
                  style={{ fontSize: '16px' }}
                  className="fa-solid fa-caret-down"
                ></i>
              }
              openPopup={true}
              style={{
                display: 'flex',
                justifyContent: 'space-between'
              }}
              options={[optionRoles]}
              styleNameButton={{ fontSize: '14px', color: 'text.primary' }}
              optionCheckDefault={'likes'}
            />
            <div style={{ display: 'flex', width: '40%' }}>
              <InputSearch label="Nhập để tìm kiếm" setKeyword={setKeyword} />
              <IconButtonOptions
                icon={<i className="fa-light fa-gear"></i>}
                options={
                  fieldFilter === 'blocks'
                    ? [
                        [
                          {
                            id: 1,
                            label: 'Bỏ cấm khỏi Trang',
                            action: () => handleBlockUnblockUserPage('unblocks')
                          }
                        ]
                      ]
                    : [
                        [
                          {
                            id: 1,
                            label: 'Cấm trên Trang',
                            action: () => handleBlockUnblockUserPage('blocks')
                          }
                        ]
                      ]
                }
                openPopup={true}
                disabled={listSelected.length ? false : true}
              />
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              height: '60vh',
              width: '100%'
            }}
          >
            <StyledDataGrid
              rows={rows}
              columns={columns}
              checkboxSelection
              disableColumnFilter
              disableColumnMenu
              disableExtendRowFullWidth
              hideFooter
              localeText={{ noRowsLabel: 'Chưa có dữ liệu' }}
              onSelectionModelChange={el => setListSelected(el)}
            />
          </div>
        </div>
      </Box>
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
    </Box>
  );
};

export default PeopleAndOtherPage;
