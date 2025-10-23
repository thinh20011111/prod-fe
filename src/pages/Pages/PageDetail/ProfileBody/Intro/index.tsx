import React from 'react';
import { makeStyles, createStyles } from '@mui/styles';
import {
  Card,
  Theme,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Typography,
  Link,
  IconButton,
  Box,
  Skeleton,
  Button
} from '@mui/material';
import { boxShadow, buttonColor } from 'src/constants/styles';
import DialogUpdateInfoPage from './DialogUpdatePage';
import {
  getPageDetailReq,
  updateLocationPageSuccess
} from 'src/store/action/socialPageAction';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import Location from 'src/components/SocialFieldUpdate/location';
import { lineClamp } from 'src/constants/styles';
import DialogLocation from 'src/components/Dialog/DialogLocation';
import { addMonitoredKeywordPage } from 'src/apis/socialPages.api';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';
const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      cardRoot: {
        margin: '20px 0px',
        borderRadius: '10px !important',
        padding: 10,
        ...boxShadow,
        border: '0px !important'
      },
      listRoot: { width: '100%' },
      typography: {
        margin: 10,
        marginBottom: 0,
        fontWeight: 'bold'
      },
      textSee: {
        marginLeft: 5,
        color: buttonColor.backgroundColor,
        fontSize: 14,
        fontWeight: 600,
        '&:hover': {
          textDecoration: 'underline'
        },
        cursor: 'pointer'
      },
      wrapText: {
        wordBreak: 'break-word',
        fontSize: '15px !important'
      },

      textShowAllPhoto: {
        textTransform: 'none',
        fontSize: '17px',
        color: buttonColor.backgroundColor
      },
      lineClamp: {
        ...lineClamp(2),
        wordBreak: 'break-word'
      } as any
    }),
  { index: 1 }
);

function Intro(props: any) {
  const { pageInfo } = props;
  const history = useHistory();
  const pageRole: RolePreviewEdit = useSelector(
    (state: any) => state.pageReducer.rolePreviewEdit
  );
  const isLoading = useSelector((state: any) => state.pageReducer.isLoading);
  const dispatch = useDispatch();
  const classes = useStyles();
  const [openDialogUpdate, setOpenDialogUpdate] = React.useState<any>(false);
  const [openDialogLocation, setOpenDialogLocation] =
    React.useState<any>(false);
  const [locationSelected, setLocationSelected] = React.useState<any>(null);
  const [infoUpdate, setInfoUpdate] = React.useState<any>([
    {
      key: null,
      title: null
    }
  ]);
  const match = useRouteMatch();
  const [checked, setChecked] = React.useState(false);
  const handleChange = () => {
    setChecked(!checked);
  };
  let { key }: any = match.params;

  React.useEffect(() => {
    setLocationSelected({
      title: pageInfo.address,
      location: {
        lat: pageInfo?.location?.lat,
        lng: pageInfo?.location?.lng
      }
    });
  }, [pageInfo]);

  const getCurrentDaySchedule = schedule => {
    const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const today = days[new Date().getDay()];
    return schedule[today];
  };

  const checkOpenStatus = schedule => {
    const todaySchedule = getCurrentDaySchedule(schedule);
    if (!todaySchedule || todaySchedule.length === 0) return 'Đang đóng cửa';

    const currentTime = new Date().getHours() * 60 + new Date().getMinutes();

    for (const timeSlot of todaySchedule) {
      if (timeSlot.open !== null && timeSlot.close !== null) {
        const openTime =
          parseInt(timeSlot.open.split(':')[0]) * 60 +
          parseInt(timeSlot.open.split(':')[1]);
        const closeTime =
          parseInt(timeSlot.close.split(':')[0]) * 60 +
          parseInt(timeSlot.close.split(':')[1]);

        if (currentTime >= openTime && currentTime <= closeTime) {
          return 'Đang mở cửa';
        }
      }
    }

    return 'Đang đóng cửa';
  };
  const getColorForStatus = (text: string) => {
    if (text === 'Luôn mở cửa' || text === 'Đang mở cửa') {
      return 'green';
    } else if (text === 'Đang đóng cửa' || text === 'Đã đóng cửa vĩnh viễn') {
      return 'red';
    }
  };

  let listProfilePage = [
    {
      type: 'text',
      key: 'description',
      title: 'Mô tả',
      icon: 'fa-solid fa-briefcase',
      text: pageInfo?.description
        ? pageInfo.description
        : 'Chỉnh sửa phần mô tả',
      note_title: 'Mô tả',
      edit: true
    },
    {
      type: 'text',
      key: 'like_count',
      icon: 'fa-solid fa-thumbs-up',
      text: pageInfo?.like_count
        ? `${pageInfo.like_count} người thích Trang này`
        : 'Chưa có ai thích trang này',
      note_title: 'Lượt thích'
    },
    pageInfo?.hours_type &&
      pageInfo?.hours_type !== 'NO_HOURS_AVAILABLE' && {
        type: 'time',
        key: 'clock',
        icon: 'fa-solid fa-clock',
        text:
          pageInfo?.hours_type === 'ALWAYS_OPEN'
            ? 'Luôn mở cửa'
            : pageInfo?.hours_type === 'CLOSED'
            ? 'Đã đóng cửa vĩnh viễn'
            : pageInfo?.hours_type === 'WEEKLY'
            ? checkOpenStatus(pageInfo?.schedule)
            : 'Chưa cập nhật thời gian mở cửa'
      },
    {
      type: 'text',
      key: 'follow_count',
      icon: 'fa-solid fa-box-check',
      text: pageInfo?.follow_count
        ? `${pageInfo.follow_count} người theo dõi Trang này`
        : 'Chưa có ai theo dõi trang này',
      note_title: 'Lượt theo dõi'
    },
    {
      type: 'link',
      key: 'page_category_ids',
      title: 'Danh mục',
      icon: 'fa-solid fa-house-building',
      text: pageInfo?.page_categories?.length
        ? pageInfo.page_categories.map(category => category.text).join(' • ')
        : 'Chưa cập nhật danh mục Trang',
      link: '#',
      edit: true,
      note_title: 'Hạng mục'
    },
    {
      type: 'text',
      key: 'phone_number',
      title: 'Số điện thoại',
      icon: 'fa-solid fa-phone',
      text: pageInfo?.phone_number
        ? pageInfo.phone_number
        : 'Nhập số điện thoại',
      edit: true,
      note_title: 'Số điện thoại'
    },
    {
      type: 'email',
      key: 'email',
      title: 'Email',
      icon: 'fa-solid fa-envelope',
      text: pageInfo?.email ? pageInfo.email : 'Thêm email',
      email: pageInfo?.email ? pageInfo.email : null,
      edit: true,
      note_title: 'Email'
    },
    {
      type: 'link',
      key: 'website',
      title: 'Website',
      icon: 'fa-solid fa-heart',
      text: pageInfo?.website ? pageInfo.website : 'Thêm Website',
      link: pageInfo?.website ? pageInfo.website : null,
      note_title: 'Trang web',
      edit: true
    },
    {
      type: 'link',
      key: 'policy_link',
      title: 'policy_link',
      icon: 'fa-solid fa-circle-info',
      text: pageInfo?.policy_link
        ? pageInfo.policy_link
        : 'Bổ sung chính sách quyền riêng tư',
      link: pageInfo?.policy_link ? pageInfo.policy_link : null,
      note_title: 'Chính sách quyền riêng tư',
      edit: true
    },
    {
      type: 'text',
      key: 'impressum',
      title: 'Tuyên bố quyền sở hữu và quyền tác giả',
      icon: 'fa fa-shield',
      text: pageInfo?.impressum
        ? pageInfo.impressum
        : 'Bổ sung tuyên bố quyền sở hữu và quyền tác giả',
      note_title: 'Tuyên bố quyền sở hữu và quyền tác giả',
      edit: true
    },
    // {
    //   type: 'text',
    //   key: 'products',
    //   title: 'Sản phẩm',
    //   icon: 'fa fa-archive',
    //   text: pageInfo?.products ? pageInfo.products : 'Thêm sản phẩm',
    //   note_title: 'Sản phẩm',
    //   edit: true
    // },
    {
      type: 'text',
      key: 'addition_information',
      title: 'Thông tin bổ sung',
      icon: 'fa-solid fa-circle-info',
      text: pageInfo?.addition_information
        ? pageInfo.addition_information
        : 'Bổ sung thông tin Trang',
      note_title: 'Thông tin bổ sung',
      edit: true
    }
  ].filter(Boolean);
  const updateLocationPage = async (locationSelected: any) => {
    let res = await addMonitoredKeywordPage(pageInfo?.id, {
      address: locationSelected?.title,
      location: {
        lat: locationSelected?.location?.lat,
        lng: locationSelected?.location?.lng
      }
    });
    if (res.status === 200) {
      dispatch(updateLocationPageSuccess(res.data.address, res.data.location));
    }
  };
  const handleOpenDialogUpdate = (field: any, multipleUpdate: any) => {
    if (multipleUpdate) {
      setInfoUpdate(field);
    } else {
      setInfoUpdate([{ key: field.key, title: field.title }]);
    }
    setOpenDialogUpdate(true);
  };

  const handleClose = () => {
    setOpenDialogUpdate(false);
    dispatch(getPageDetailReq(pageInfo.id));
  };

  const renderIntroProfilePage = (options: any) => {
    return options
      .filter(
        el =>
          pageRole.role === 'owner' ||
          pageRole.role === 'admin' ||
          pageInfo[el.key]
      )
      .map((el: any, index) => (
        <ListItem
          key={`${index}+ ${el.key}`}
          secondaryAction={
            pageRole.role === 'owner' || pageRole.role === 'admin' ? (
              el.edit ? (
                <IconButton
                  edge="end"
                  style={{ color: buttonColor.backgroundColor }}
                  onClick={() => {
                    el.key === 'location'
                      ? setOpenDialogLocation(true)
                      : handleOpenDialogUpdate(el, false);
                  }}
                >
                  <i className="fa-solid fa-pen" style={{ fontSize: 20 }}></i>
                </IconButton>
              ) : null
            ) : null
          }
        >
          <ListItemIcon sx={{ color: '#8C939D', minWidth: 36 }}>
            <i className={`${el.icon} fa-lg`}></i>
          </ListItemIcon>
          <ListItemText
            primary={
              el.type === 'text' ? (
                el?.text?.length < 300 ? (
                  <Typography style={{ wordBreak: 'break-word' }}>
                    {el?.text}
                  </Typography>
                ) : !checked ? (
                  <>
                    <Typography className={classes.lineClamp}>
                      {el?.text}
                    </Typography>
                    <span className={classes.textSee} onClick={handleChange}>
                      Xem thêm
                    </span>
                  </>
                ) : (
                  <>
                    <Typography sx={{ wordBreak: 'break-word' }}>
                      {el?.text}
                    </Typography>
                    <span className={classes.textSee} onClick={handleChange}>
                      Thu gọn
                    </span>
                  </>
                )
              ) : el.type === 'link' ? (
                <Link
                  className={classes.wrapText}
                  href={el?.link ? `${el.link}` : undefined}
                  underline={el?.link ? 'hover' : 'none'}
                  sx={{
                    cursor:
                      pageRole.role === 'owner' || pageRole.role === 'admin'
                        ? 'pointer'
                        : 'text',
                    fontWeight: el?.email ? 'normal' : 600,
                    color: buttonColor.backgroundColor
                  }}
                  onClick={() => {
                    if (
                      pageRole.role === 'owner' ||
                      pageRole.role === 'admin'
                    ) {
                      if (el.key === 'location') {
                        setOpenDialogLocation(true);
                      } else if (!el?.link) {
                        handleOpenDialogUpdate(el, false);
                      }
                    }
                  }}
                >
                  {el.text}
                </Link>
              ) : el.type === 'email' ? (
                <a
                  className={classes.wrapText}
                  style={{
                    textDecoration: 'none',
                    color: buttonColor.backgroundColor,
                    cursor: 'pointer',
                    fontWeight: el?.email ? 'normal' : 600
                  }}
                  href={el?.email ? `mailto:${el.email}` : undefined}
                  onClick={() =>
                    (pageRole.role === 'owner' || pageRole.role === 'admin') &&
                    !el?.email &&
                    handleOpenDialogUpdate(el, false)
                  }
                >
                  {el.text}
                </a>
              ) : el.type === 'time' ? (
                <Typography sx={{ color: getColorForStatus(el?.text) }}>
                  {el?.text}
                </Typography>
              ) : null
            }
            secondary={
              <Typography style={{ fontSize: '12px' }}>
                {el.note_title}
              </Typography>
            }
          />
        </ListItem>
      ));
  };

  return (
    <div style={{ width: '100%' }}>
      {isLoading ? (
        <Card
          className={classes.cardRoot}
          variant="outlined"
          sx={{ width: '100%', backgroundColor: 'background.primary' }}
        >
          <Box>
            <Skeleton variant="text" sx={{ width: '100px', height: '35px' }} />
            {Array.from(new Array(3)).map((item: any) => (
              <Box
                sx={{
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'center',
                  padding: '10px 0'
                }}
              >
                <Skeleton variant="circular" width={40} height={40} />
                <Skeleton
                  variant="text"
                  sx={{ width: '300px', height: '30px' }}
                />
              </Box>
            ))}
          </Box>
        </Card>
      ) : (
        <Card
          className={classes.cardRoot}
          variant="outlined"
          sx={{ width: '100%', backgroundColor: 'background.primary' }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'end'
            }}
          >
            <Typography className={classes.typography} style={{ fontSize: 19 }}>
              <b>Giới thiệu</b>
            </Typography>
            {key !== 'about' && (
              <Button
                onClick={() => {
                  const path = window.location.pathname;
                  history.push(`${path}/about`);
                }}
                sx={{ float: 'right' }}
              >
                <Typography className={classes.textShowAllPhoto}>
                  Xem chi tiết
                </Typography>
              </Button>
            )}
          </div>
          <List className={classes.listRoot}>
            {pageInfo?.province || pageInfo?.zip || pageInfo?.address ? (
              <div
                style={{ margin: '0px 12px' }}
                onDoubleClick={() =>
                  pageRole.role === 'admin' &&
                  handleOpenDialogUpdate(
                    [
                      {
                        key: 'address'
                      },
                      {
                        key: 'province'
                      },
                      {
                        key: 'zip'
                      },
                      {
                        key: 'location',
                        title: 'Chỉnh sửa vị trí'
                      }
                    ],
                    true
                  )
                }
              >
                {/* <CULocationPost
                locationSelected={{
                  location: [
                    pageInfo?.location
                      ? pageInfo?.location
                      : { lat: 20.996301030473628, lng: 105.86687564849855 }
                  ],
                  name: `${pageInfo?.address}${
                    pageInfo?.province ? `, ${pageInfo?.province?.name}` : ''
                  }${pageInfo?.zip ? `, ${pageInfo?.zip}` : ''}`
                }}
                style={{
                  width: '100%',
                  height: '169px',
                  borderRadius: '8px',
                  padding: '0px 18px'
                }}
              /> */}
                {pageInfo?.province ||
                pageInfo?.district ||
                pageInfo?.ward ||
                pageInfo?.address ? (
                  <Box
                    sx={{
                      border: '1px solid #ced0d4',
                      padding: '10px',
                      borderRadius: '5px'
                    }}
                  >
                    <Location
                      locationSelected={{
                        lat: pageInfo?.location?.lat,
                        lng: pageInfo?.location?.lng
                      }}
                      IsShowButtonClickMyLocation={
                        pageRole?.role === 'owner' || pageRole?.role === 'admin'
                      }
                    />
                    {pageRole?.role === 'owner' ||
                    pageRole?.role === 'admin' ? (
                      <Typography
                        sx={{
                          textDecoration: 'none',
                          display: 'flex',
                          justifyContent: 'end',
                          cursor: 'pointer',
                          color: buttonColor.backgroundColor
                        }}
                        onClick={() => setOpenDialogLocation(true)}
                      >
                        Đặt lại vị trí
                      </Typography>
                    ) : null}
                  </Box>
                ) : null}
              </div>
            ) : (
              renderIntroProfilePage([
                {
                  type:
                    pageRole.role === 'owner' || pageRole?.role === 'admin'
                      ? 'link'
                      : 'text',
                  key: 'location',
                  title:
                    pageRole.role === 'owner' || pageRole?.role === 'admin'
                      ? 'Nhập vị trí'
                      : 'Chưa có vị trí',
                  icon:
                    pageRole.role === 'owner' || pageRole?.role === 'admin'
                      ? 'fa-solid fa-location-dot'
                      : pageInfo?.address === null
                      ? ''
                      : 'fa-solid fa-location-dot',
                  text: pageInfo?.address
                    ? pageInfo.address
                    : pageRole.role === 'owner' || pageRole?.role === 'admin'
                    ? 'Nhập vị trí'
                    : '',
                  edit:
                    pageRole.role === 'owner' || pageRole?.role === 'admin'
                      ? true
                      : false
                }
              ])
            )}
            {renderIntroProfilePage(listProfilePage)}
          </List>
        </Card>
      )}
      {openDialogUpdate && (
        <DialogUpdateInfoPage
          pageInfo={pageInfo}
          open={openDialogUpdate}
          handleClose={handleClose}
          title="Chỉnh sửa thông tin trang"
          infoUpdate={infoUpdate}
        />
      )}
      {openDialogLocation && (
        <DialogLocation
          open={openDialogLocation}
          handleClose={() => {
            setOpenDialogLocation(false);
          }}
          locationSelected={locationSelected}
          setLocationSelected={setLocationSelected}
          handleAction={updateLocationPage}
        />
      )}
    </div>
  );
}

export default Intro;
