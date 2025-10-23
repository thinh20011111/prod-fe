import {
  Box,
  Divider,
  IconButton,
  List,
  ListSubheader,
  Typography
} from '@mui/material';
import React from 'react';
import { formatDateTimeToDate } from 'src/common/string';
import { SkeletonHistory } from 'src/components/Skeleton/skeletonHistory';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import MenuAction from '../Menu';
import SocialInfinityScroll from '../SocialInfinityScroll';
import { useInView } from 'react-hook-inview';
import { hideBookmark, hideTagUser } from 'src/apis/socialPost.api';

const ListItemDiary = (props: any) => {
  const {
    dataApi,
    params,
    paramsUnlike,
    styleRoot,
    paramsGroupBy,
    apiDelete,
    infoRequest,
    renderItem,
    typeLoadMore,
    type
  } = props;

  const [listDelete, setListDelete] = React.useState<any>([]);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [itemSelected, setItemSelected] = React.useState<any>();
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [ref, isVisible] = useInView({
    threshold: 1
  });

  const handleClickMenu = (event: any, item) => {
    setItemSelected(item);
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleDelete = async () => {
    try {
      let res = await hideBookmark(itemSelected?.id);
      if (res.status === 200) {
        setListDelete(pre => pre.concat([itemSelected?.id]));
        setAnchorEl(null);
        setOpenPopper(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: renderNoti()
        });
      }
    } catch (e: any) {
      setOpenSnackbar(true);
      setNoti({
        code: e?.response?.status ?? 500,
        message: 'Xảy ra lỗi trong quá trình xóa.Vui lòng thử lại sau!'
      });
    }
  };

  const renderLabel = () => {
    if (type === 'moment' || paramsUnlike) {
      return 'Bỏ thích';
    } else {
      return 'Xóa';
    }
  };

  const renderNoti = () => {
    if (type === 'moment' || paramsUnlike) {
      return 'Bỏ thích thành công.';
    } else {
      return 'Xóa thành công.';
    }
  };

  const removeTagUser = async () => {
    const postId = itemSelected.id;
    let res = await hideTagUser(postId);
    if (res.status === 200) {
      setListDelete(pre => pre.concat([itemSelected.id]));
      setAnchorEl(null);
      setOpenPopper(false);
      setOpenSnackbar(true);
      setNoti({
        code: 200,
        message: 'Gỡ thẻ thành công.'
      });
    }
  };

  const renderContent = (item: any) => {
    return (
      <>
        <List
          sx={{
            width: '100%',
            maxWidth: '100%',
            bgcolor: 'background.primary',
            marginBottom: '2px'
          }}
          style={{ borderRadius: '5px' }}
          component="nav"
          aria-labelledby="nested-list-subheader"
          subheader={
            <ListSubheader
              disableSticky
              component="div"
              id="nested-list-subheader"
              sx={{ paddingTop: '1px' }}
            >
              <Typography
                style={{
                  fontSize: 17,
                  fontWeight: 600
                }}
              >
                {item?.title}
              </Typography>
            </ListSubheader>
          }
        >
          {item?.data?.map((el: any, index) => {
            return (
              <React.Fragment key={index}>
                {index > 0 ? <Divider /> : null}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingRight: '15px'
                  }}
                >
                  {renderItem(el)}
                  <IconButton
                    onClick={e => {
                      handleClickMenu(e, el);
                    }}
                    style={{ margin: 'auto 0px' }}
                  >
                    <i className="far fa-ellipsis-h"></i>
                  </IconButton>
                </Box>
              </React.Fragment>
            );
          })}
        </List>
      </>
    );
  };

  return (
    <>
      <List sx={{ width: '100%' }}>
        <SocialInfinityScroll
          noData={
            <div style={{ width: '100%', paddingTop: 25 }}>
              <h1 style={{ textAlign: 'center', fontSize: 20 }}>
                Không có dữ liệu!
              </h1>
            </div>
          }
          renderItem={renderContent}
          typeLoadMore={typeLoadMore}
          limit={15}
          apiGetData={dataApi}
          params={params}
          infoRequest={infoRequest}
          styleRoot={styleRoot}
          loader={<SkeletonHistory refLoad={ref} />}
          type="group"
          listDelete={listDelete}
          functionGroupBy={formatDateTimeToDate}
          paramsGroupBy={paramsGroupBy}
          scrollThreshold={'50%'}
        />
      </List>
      <MenuAction
        anchorEl={anchorEl}
        openPopper={openPopper}
        setOpenPopper={setOpenPopper}
        handleCloseMenu={handleCloseMenu}
        listMenu={[
          {
            key: 'delete',
            icon: paramsUnlike
              ? 'fa-regular fa-thumbs-up'
              : 'fa-light fa-trash-can',
            label: renderLabel(),
            action: () => {
              handleDelete();
              handleCloseMenu();
            },
            hidden: params?.status_type === 'status_mentions'
          },
          {
            key: 'removeTag',
            label: 'Gỡ thẻ',
            icon: 'fa-light fa-tag',
            action: () => {
              handleCloseMenu();
              removeTagUser();
            },
            hidden: params?.status_type !== 'status_mentions'
          }
        ]}
      />
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti.code}
        message={noti.message}
      />
    </>
  );
};

export default ListItemDiary;
