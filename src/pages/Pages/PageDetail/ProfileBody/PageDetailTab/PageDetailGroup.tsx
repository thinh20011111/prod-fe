import {
  Box,
  Divider,
  Grid,
  ListItemText,
  Stack,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { getListGroupApi } from 'src/apis/socialGroup';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogUpdatePage from 'src/components/Dialog/DialogUpdatePage';
import { boxShadowCardEdit, buttonColor } from 'src/constants/styles';
import InfiniteScroll from 'react-infinite-scroll-component';
import {
  createlinkGroupToPage,
  deleteLinkGroupToPage,
  getGroupsLinkToPage
} from 'src/apis/socialPages.api';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { ResponseApi } from 'src/@types/api';
import helperPage from 'src/assets/images/helper_page.png';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapHeader: {
    borderRadius: 10,
    display: 'flex',
    marginTop: 30,
    ...boxShadowCardEdit,
    width: '100%'
  },
  typography: {
    margin: 10,
    marginBottom: 0,
    fontWeight: 'bold'
  },
  groupItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: '10px 0'
  },
  titleGroup: {
    fontSize: '18px',
    fontWeight: '600 !important',
    maxWidth: '360px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  }
}));
interface Props {
  pageInfo: any;
  rolePreviewEdit: RolePreviewEdit;
}

const PageDetailGroup = (props: Props) => {
  const theme: any = useTheme();
  const classes = useStyles();
  const history = useHistory();
  const { pageInfo, rolePreviewEdit } = props;
  const [openDialogGroupLink, setOpenDialogGroupLink] =
    React.useState<any>(false);
  const [groupSelected, setGroupSelected] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [hasMore, setHasMore] = React.useState(true);
  const [groupsLinkTo, setGroupsLinkTo] = useState<any>([]);
  const [listAdminGroup, setListAdminGroup] = useState<any>([]);

  const fetchGroupsToLinkPage = async (limit: any, since_id: any = null) => {
    let res: ResponseApi = await getGroupsLinkToPage(
      pageInfo?.id,
      since_id ? { limit: limit, since_id: since_id } : { limit: limit }
    );
    if (res.status === 200) {
      setGroupsLinkTo(res.data);
      if (res.data.length < limit) setHasMore(false);
    }
  };

  const handleLinkGroupToPage = async () => {
    try {
      let res = await createlinkGroupToPage(pageInfo?.id, {
        group_id: groupSelected
      });
      if (res.status === 200) {
        setIsLoading(false);
        setOpenDialogGroupLink(false);
        fetchGroupsToLinkPage(10);
      }
    } catch (e) {
      console.log(e);
    }
  };

  const handleDeleteLinkGroupToPage = async (id: any) => {
    let res = await deleteLinkGroupToPage(pageInfo?.id, {
      group_id: id
    });
    if (res.status === 200) {
      fetchGroupsToLinkPage(10);
    }
  };

  const getListAdminGroup = async () => {
    let response: ResponseApi = await getListGroupApi({
      tab: 'admin'
    });

    if (response.status === 200) {
      const idList = response.data.reduce((acc, item) => {
        return [...acc, item.id];
      }, []);
      setListAdminGroup(idList);
    }
  };

  useEffect(() => {
    if (pageInfo?.id) {
      fetchGroupsToLinkPage(10);
    }
  }, [pageInfo]);

  useEffect(() => {
    getListAdminGroup();
  }, [JSON.stringify(groupsLinkTo)]);

  const funcLoad = () => {
    let mediaLast = [...groupsLinkTo].pop();
    let maxId = mediaLast?.id;
    if (groupsLinkTo.length) {
      fetchGroupsToLinkPage(5, maxId);
    }
  };

  return (
    <Box className={classes.root}>
      <Box
        className={classes.wrapHeader}
        sx={{ backgroundColor: 'background.primary' }}
      >
        <Box
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '10px',
            width: '100%'
          }}
        >
          <Typography
            sx={{
              marginBottom: '10px',
              width: '100%',
              fontSize: 20,
              display: 'flex',
              justifyContent: 'space-between'
            }}
            className={classes.typography}
            variant="h5"
          >
            <b>Nhóm của trang này</b>
            {groupsLinkTo?.length > 0 && ['admin', 'owner'].includes(rolePreviewEdit.role) ? (
              <ButtonInherit
                action={() => {
                  setOpenDialogGroupLink(true);
                }}
                color={buttonColor.backgroundColor}
                label="Thêm liên kết"
              />
            ) : null}
          </Typography>
          <Divider sx={{ width: '100%', borderColor: theme.palette.divider }} />

          {groupsLinkTo?.length === 0 ? (
            <>
              <img
                src={helperPage}
                style={{ margin: '35px' }}
                alt="image"
                onError={(e: any) => (e.target.src = helperPage)}
              />
              {rolePreviewEdit.role ? (
                <Typography
                  className={classes.typography}
                  variant="h6"
                  sx={{
                    maxWidth: '450px'
                  }}
                  align="center"
                >
                  Xây dựng cộng đồng xoay quanh Trang của bạn
                </Typography>
              ) : null}
              <Typography
                sx={{ width: '60%', fontSize: 16 }}
                className={classes.typography}
                variant="body2"
                align="center"
              >
                {rolePreviewEdit.role
                  ? 'Nhóm là không gian để fan của Trang đăng, bình luận và thảo luận về mọi nội dung của Trang. Bạn có thể liên kết một nhóm có sẵn hoặc tạo nhóm mới.'
                  : 'Hiện tại không có nhóm liên kết với Trang này'}
              </Typography>
              {rolePreviewEdit.role ? (
                <Stack
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                  sx={{ margin: '26px' }}
                  spacing={1}
                >
                  <ButtonCustom
                    label="Liên kết nhóm"
                    icon={null}
                    style={{
                      display: 'flex',
                      width: '100%',
                      fontSize: 14,
                      minWidth: 120,
                      backgroundColor: buttonColor.backgroundColor,
                      color: ' #e7f3ff'
                    }}
                    action={() => {
                      setOpenDialogGroupLink(true);
                    }}
                  />
                </Stack>
              ) : null}
            </>
          ) : (
            <Grid id="scrollable" sx={{ width: '100%', marginTop: '10px' }}>
              <InfiniteScroll
                dataLength={groupsLinkTo.length}
                next={funcLoad}
                hasMore={hasMore}
                loader={''}
                style={{ overflow: 'hidden', marginRight: 10, width: '100%' }}
                scrollableTarget="scrollable"
                scrollThreshold={0.8}
              >
                {groupsLinkTo?.map((item: any, index) => {
                  const unLink =
                    listAdminGroup.includes(item.id) || rolePreviewEdit.role;

                  return (
                    <Grid className={classes.groupItem}>
                      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                        <AvatarSocial
                          type="feed"
                          avatarObj={item?.banner}
                          style={{ width: 50, height: 50 }}
                        ></AvatarSocial>
                        <ListItemText
                          style={{ marginTop: '0px', marginLeft: '15px' }}
                          primary={
                            <Typography className={classes.titleGroup}>
                              {item?.title}
                            </Typography>
                          }
                          secondary={
                            <Typography fontSize="14px" fontWeight="400">
                              {item?.is_private
                                ? 'Nhóm bí mật'
                                : 'Nhóm công khai'}
                            </Typography>
                          }
                        />
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                        {unLink && rolePreviewEdit.role ? (
                          <ButtonInherit
                            action={() => {
                              handleDeleteLinkGroupToPage(item?.id);
                            }}
                            style={{ textTransform: 'none' }}
                            label="Hủy liên kết"
                          ></ButtonInherit>
                        ) : null}
                        <ButtonInherit
                          action={() => {
                            // setUpdate(true);
                            history.push(
                              `/group/${item?.username ?? item?.id}`
                            );
                          }}
                          color={buttonColor.backgroundColor}
                          label={'Đi tới'}
                        />
                      </Box>
                    </Grid>
                  );
                })}
              </InfiniteScroll>
            </Grid>
          )}
        </Box>
        {openDialogGroupLink && (
          <DialogUpdatePage
            open={openDialogGroupLink}
            handleClose={() => {
              setOpenDialogGroupLink(false);
            }}
            title="Liên kết nhóm bạn quản lý"
            text="Bạn có thể liên kết các nhóm mình quản lý với Trang. Trang này sẽ trở thành quản trị viên của mỗi nhóm liên kết, đồng thời tất cả quản trị viên, người kiểm duyệt và biên tập viên của Trang đều có thể quản lý nhóm. Bạn có thể quản lý những vai trò này trong phần Cài đặt Trang hoặc hủy liên kết nhóm bất cứ lúc nào."
            styleText={{ fontWeight: 'normal' }}
            action={() => {
              handleLinkGroupToPage();
              setIsLoading(true);
            }}
            labelButton="Liên kết"
            type="shareGrow"
            line={1}
            loading={isLoading}
            pageInfo={pageInfo}
            setGroupSelected={setGroupSelected}
          />
        )}
      </Box>
    </Box>
  );
};

export default PageDetailGroup;
