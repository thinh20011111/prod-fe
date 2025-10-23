import React, { useEffect, useState } from 'react';
import {
  Typography,
  Theme,
  Divider,
  Link,
  Box,
  useTheme,
  List,
  ListItemText,
  ListItemButton,
  Collapse
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import { boxShadow, buttonColor } from 'src/constants/styles';
import ButtonCustom from 'src/components/Button/Button';
import {
  addMonitoredKeywordPage,
  deletePageApi,
  lockPageApi,
  unlockPageApi,
  updateSettingContentPage
} from 'src/apis/socialPages.api';

import { useFormik } from 'formik';
import SocialFieldUpdate from 'src/components/SocialFieldUpdate/SocialFieldUpdate';
import { useHistory } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { notiSharePost } from 'src/store/action/socialPostAction';
import {
  getListMyPageReq,
  resetListPage,
  updateHasMore
} from 'src/store/action/socialPageAction';

interface settingPage {
  updated_at: Date;
  age_restrictions: string | any;
  visitor_posts: any;
}

interface PageGeneralSettings {
  id?: string;
  pageInfo?: any;
  settingPage?: settingPage;
  setOpenSnackbar?: React.SetStateAction<any>;
  setNoti?: React.SetStateAction<any>;
}

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapHeader: {
    borderRadius: '10px',
    padding: '0px 20px 0px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'start',
    margin: 30,
    width: '100%'
  },
  boxField: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    width: '100%',
    margin: '10px 0px',
    justifyContent: 'center'
  },
  linkShop: {
    cursor: 'pointer',
    color: buttonColor.backgroundColor,
    marginTop: '10px'
  },
  titleSetting: {
    margin: '10px auto !important',
    width: '150px'
  }
}));

const PageGeneralSettings: React.FC<PageGeneralSettings> = props => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const { id, pageInfo, settingPage, setOpenSnackbar, setNoti } = props;
  const [settingsContent, setSettingsContent] = useState<any>(null);
  const [isLoadingLockPage, setIsLoadingLockPage] = useState<boolean>(false);
  const [openDialogDeletePage, setOpenDialogDeletePage] = useState<any>(false);
  const [openDialogLockPage, setOpenDialogLockPage] = useState<any>(false);
  const history = useHistory();

  const formik = useFormik({
    initialValues: {
      visitor_posts: null as any,
      age_restrictions: null as any,
      monitored_keywords: null as any
    },
    onSubmit: values => {
      if (id) {
        updateSettingsContentPage({
          values
        });
      }
    }
  });

  let optionVisitorPosts: any = [
    // { id: 'allow', text: 'Bất kỳ người dùng nào' },
    // { id: 'review', text: 'Phê duyệt trước khi đăng bài' },
    { id: 'disable', text: 'Không cho phép đăng bài' }
  ];

  let optionAgeRestrictions: any = [
    { id: 'public', text: 'Bất kỳ người dùng nào' },
    { id: 'over17', text: 'Người dùng trên 17 tuổi' },
    { id: 'over18', text: 'Người dùng trên 18 tuổi' },
    { id: 'over21', text: 'Người dùng trên 21 tuổi' }
  ];

  const fieldSetting: any = [
    {
      field_type: 'autocomplete',
      name: 'visitor_posts',
      label: 'Giới hạn người dùng đăng bài',
      placeholder: 'Không cho phép đăng bài',
      options: [
        // { id: 'allow', text: 'Bất kỳ người dùng nào' },
        // { id: 'review', text: 'Phê duyệt trước khi đăng bài' },
        { id: 'disable', text: 'Không cho phép đăng bài' }
      ],
      disabled: true // Do not allow users to post on the page
    },
    {
      field_type: 'autocomplete',
      name: 'age_restrictions',
      label: 'Giới hạn độ tuổi',
      helpText:
        'Khi giới hạn tuổi cho Trang của bạn, những người có tuổi bé hơn sẽ không thể xem được Trang hoặc nội dung Trang của bạn',
      placeholder: 'Giới hạn độ tuổi',
      options: [
        { id: 'public', text: 'Bất kỳ người dùng nào' },
        { id: 'over17', text: 'Người dùng trên 17 tuổi' },
        { id: 'over18', text: 'Người dùng trên 18 tuổi' },
        { id: 'over21', text: 'Người dùng trên 21 tuổi' }
      ]
    },
    {
      field_type: 'textField',
      name: 'monitored_keywords',
      label: 'Kiểm duyệt nội dung',
      description: 'Thêm từ, cụm từ cần kiểm duyệt',
      maxLength: 30,
      minLength: 2,
      buttonAdd: {
        label: 'Thêm',
        style: {
          width: '76px',
          fontWeight: '600 !important',
          height: '38px'
        }
      },
      multipleAdd: true,
      buttonDeleteAll: {
        label: 'Xóa tất cả',
        style: {
          width: 'fit-content',
          // height: '40px',
          whiteSpace: 'nowrap'
        },
        dataDefault: formik.values.monitored_keywords,
        action: () => formik.setFieldValue('monitored_keywords', [])
      },
      buttonSave: {
        label: 'Lưu thay đổi',
        style: {
          width: 'fit-content',
          // height: '40px',
          marginLeft: '10px',
          whiteSpace: 'nowrap'
        },
        action: () => updateMonitoredKeywordPage(),
        type: 'save_all'
      }
    }
  ];

  useEffect(() => {
    if (id && settingPage) {
      setSettingsContent({
        visitor_posts:
          optionVisitorPosts.find(
            (el: any) => el.id === settingPage.visitor_posts
          ) || null,
        age_restrictions:
          optionAgeRestrictions.find(
            (el: any) => el.id === settingPage.age_restrictions
          ) || null
      });

      let dataSetting: any = {
        visitor_posts:
          optionVisitorPosts.find(
            (el: any) => el.id === settingPage.visitor_posts
          ) || null,
        age_restrictions:
          optionAgeRestrictions.find(
            (el: any) => el.id === settingPage.age_restrictions
          ) || null,
        monitored_keywords: pageInfo.monitored_keywords
      };
      formik.setValues(dataSetting);
    }
  }, [JSON.stringify(settingPage)]);

  useEffect(() => {
    if (
      settingsContent &&
      formik.values.age_restrictions &&
      formik.values.age_restrictions !== settingsContent.age_restrictions
    ) {
      formik.handleSubmit();
    }
  }, [JSON.stringify(formik.values.age_restrictions)]);

  const updateSettingsContentPage = async (value: any) => {
    try {
      let response = await updateSettingContentPage(id, {
        visitor_posts: value.values.visitor_posts?.id || null,
        age_restrictions: value.values.age_restrictions?.id || null
      });
      if (response.status === 200) {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Cập nhật thành công.'
        });
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: error.response.status,
        message: 'Có lỗi xảy ra trong quá trình xử lý.Vui lòng thử lại sau!'
      });
    }
  };

  const updateMonitoredKeywordPage = async () => {
    try {
      if (id) {
        let response = await addMonitoredKeywordPage(id, {
          monitored_keywords: formik.values.monitored_keywords.length
            ? formik.values.monitored_keywords
            : []
        });
        if (response.status === 200) {
          setOpenSnackbar(true);
          setNoti({
            code: 200,
            message: 'Lưu thay đổi thành công.'
          });
        }
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: error.response.status,
        message: 'Có lỗi xảy ra trong quá trình xử lý.Vui lòng thử lại sau!'
      });
    }
  };

  const handleDeletePage = async () => {
    try {
      let response = await deletePageApi(pageInfo.id);
      if (response.status === 200) {
        history.push(`/pages/management`);
        // Tương tự khi tạo page. Nhưng Url về thẳng trang listpage khiến không thông qua main layout dữ liệu không được lấy mới
        dispatch(resetListPage());
        dispatch(getListMyPageReq({ page: 1, limit: 10 }));
        dispatch(updateHasMore(true));
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: error.response.status,
        message: 'Có lỗi xảy ra trong quá trình xử lý.Vui lòng thử lại sau!'
      });
    }
  };
  const handleLockPage = async () => {
    try {
      setIsLoadingLockPage(true);
      const response = await lockPageApi({ id: pageInfo.id });
      if (response.status === 200) {
        dispatch(
          notiSharePost({
            code: 200,
            msg: 'Khóa trang thành công!'
          })
        );
        //điều hướng page khi khóa thành công
        if (pageInfo?.page_purpose === 'sell_products') {
          history.push('/marketplace/home');
        } else {
          history.push('/pages/management');
        }
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: error?.response?.data?.error
      });
    }
  };
  const handleUnLockPage = async () => {
    try {
      const response = await unlockPageApi({ id: pageInfo.id });
      if (response.status === 200) {
        dispatch(
          notiSharePost({
            code: 200,
            msg: 'Mở khóa trang thành công!'
          })
        );
        //điều hướng page khi mở thành công
        if (pageInfo?.page_purpose === 'sell_products') {
          history.push('/marketplace/home');
        } else {
          history.push('/pages/management');
        }
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: error?.response?.data?.error
      });
    }
  };
  const contentDialogLockPage = () => {
    return (
      <List>
        {pageInfo?.page_purpose === 'sell_products' ? (
          <>
            <ListItemButton>
              <ListItemText
                primary={
                  <Typography style={{ wordBreak: 'break-word' }}>
                    Khi khóa trang, bạn sẽ có thời gian 7 ngày để hoàn thiện các
                    đơn hàng còn dang dở. Trong khoảng thời gian này:
                  </Typography>
                }
              />
            </ListItemButton>
            <Collapse in={true} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemText
                    primary={
                      <Typography style={{ wordBreak: 'break-word' }}>
                        - Các sản phẩm của cửa hàng sẽ không được quảng bá trên
                        không gian thương mại.
                      </Typography>
                    }
                  />
                </ListItemButton>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemText
                    primary={
                      <Typography style={{ wordBreak: 'break-word' }}>
                        - Không tham gia các chương trình khuyến mãi.
                      </Typography>
                    }
                  />
                </ListItemButton>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemText
                    primary={
                      <Typography style={{ wordBreak: 'break-word' }}>
                        - Không được thực hiện các giao dịch mua bán mới
                      </Typography>
                    }
                  />
                </ListItemButton>
              </List>
            </Collapse>
            <ListItemButton>
              <ListItemText
                primary={
                  <Typography style={{ wordBreak: 'break-word' }}>
                    Sau 7 ngày. Trang bán hàng của bạn sẽ chính thức bị khóa.
                  </Typography>
                }
              />
            </ListItemButton>
            <Collapse in={true} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemText
                    primary={
                      <Typography style={{ wordBreak: 'break-word' }}>
                        - Các sản phẩm chờ duyệt sẽ chuyển về trạng thái bản
                        nháp.
                      </Typography>
                    }
                  />
                </ListItemButton>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemText
                    primary={
                      <Typography style={{ wordBreak: 'break-word' }}>
                        - Các sản phẩm đang hoạt động sẽ chuyển về bị ẩn. Và khi
                        mở lại shop bạn sẽ tự mở lại chúng.
                      </Typography>
                    }
                  />
                </ListItemButton>
              </List>
            </Collapse>
          </>
        ) : (
          <>
            <ListItemText
              primary={
                <Typography style={{ wordBreak: 'break-word' }}>
                  Bạn có chắc chắn muốn vô hiệu hóa Trang không?
                </Typography>
              }
            />
            <ListItemText
              primary={
                <Typography style={{ wordBreak: 'break-word' }}>
                  Tên Trang của bạn sẽ bị gỡ khỏi hầu hết các nội dung bạn đã
                  chia sẻ trên EMSO.
                </Typography>
              }
            />
          </>
        )}
      </List>
    );
  };

  return (
    <Box className={classes.root}>
      <Box
        className={classes.wrapHeader}
        style={{ ...boxShadow }}
        sx={{ backgroundColor: 'background.primary' }}
      >
        <Box
          style={{
            width: '100%'
          }}
        >
          <Typography
            variant="h6"
            fontSize={20}
            className={classes.titleSetting}
          >
            <b>Cài đặt chung</b>
          </Typography>
          <Divider />
        </Box>
        <Box style={{ padding: '20px 16px', width: '100%' }}>
          <Typography variant="body1" fontWeight={700} fontSize={20}>
            Quản lý nội dung trên Trang
          </Typography>
          <Box className={classes.boxField}>
            <SocialFieldUpdate formik={formik} fieldUpdate={fieldSetting} />
            {/* code cũ trường hợp gỡ trang page_content
            {pageInfo?.page_purpose === 'sell_products' ? (
              pageInfo?.status === 'active' ? (
                <Link
                  onClick={() => setOpenDialogLockPage(true)}
                  className={classes.linkShop}
                >{`Khoá trang ${pageInfo.title} tạm thời`}</Link>
              ) : (
                <Link
                  onClick={() => handleUnLockPage()}
                  className={classes.linkShop}
                >{`Mở lại trang ${pageInfo.title}`}</Link>
              )
            ) : (
            //chức năng xóa trang
              <Box style={{ display: 'flex', flexDirection: 'column' }}>
                <Typography>
                  <b>Gỡ trang</b>
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ fontSize: 12, width: '100%' }}
                >
                  Khi nhấp vào xóa, Trang của bạn sẽ bị xóa vĩnh viễn. Sau khi
                  xóa vĩnh viễn, tất cả các dữ liệu của Trang sẽ bị xóa và không
                  thể khôi phục lại.
                </Typography>
                <Link
                  onClick={() => setOpenDialogDeletePage(true)}
                  sx={{ cursor: 'pointer', color: buttonColor.backgroundColor }}
                >{`Xóa vĩnh viễn ${pageInfo.title}`}</Link>
              </Box>
            )} */}

            {pageInfo?.page_relationship?.role === 'owner' ? (
              pageInfo?.status === 'active' ? (
                <Link
                  onClick={() => setOpenDialogLockPage(true)}
                  className={classes.linkShop}
                >{`Khoá trang ${pageInfo.title} tạm thời`}</Link>
              ) : (
                <Link
                  onClick={() => handleUnLockPage()}
                  className={classes.linkShop}
                >{`Mở lại trang ${pageInfo.title}`}</Link>
              )
            ) : null}
          </Box>
        </Box>
      </Box>
      {/* <DialogConfirm
        title="Gỡ Trang"
        text="Bạn có chắc chắn muốn xóa vĩnh viễn Trang này? Tất cả dữ liệu sẽ bị xóa và không thể khôi phục sau khi bạn xác nhận Gỡ Trang"
        open={openDialogDeletePage}
        handleClose={() => setOpenDialogDeletePage(false)}
        action={handleDeletePage}
        labelButton="Gỡ Trang vĩnh viễn"
        colorButton={buttonColor.backgroundColor}
      /> */}
      <DialogConfirm
        title="Khóa trang"
        alignText="center"
        text={contentDialogLockPage()}
        open={openDialogLockPage}
        handleClose={() => setOpenDialogLockPage(false)}
        action={handleLockPage}
        labelButton="Xác nhận khóa page"
        loading={isLoadingLockPage}
      />
    </Box>
  );
};

export default PageGeneralSettings;
