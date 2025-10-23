import {
  Box,
  Card,
  CardActions,
  CardContent,
  Grid,
  Link,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import Dexie from 'dexie';
import { cloneDeep } from 'lodash';
import React, { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch, useSelector } from 'react-redux';
import { createRoomChatPage, getSubscriptionRoom } from 'src/apis/socialChat.apis';
import {
  getListLikedFollowedPages,
  getListAdminPage,
  likeFollowPage
} from 'src/apis/socialPages.api';
import { blockPages } from 'src/apis/socialUser';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonCustom from 'src/components/Button/Button';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import CUPost from 'src/components/CUPost';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogReport from 'src/components/Dialog/DialogReport';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { SkeletonPageLiked } from 'src/components/Skeleton/skeleton';
import { boxShadow, buttonColor } from 'src/constants/styles';
import {
  getMessageAutomatic,
  selectedUserBoxChat
} from 'src/store/action/socialChatAction';
import { crudBookmarkApi } from 'src/apis/socialPost.api';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import DialogCreateCollectionSaved from 'src/components/Dialog/DialogCreateCollectionSaved';
import { useParams } from 'react-router-dom';
import { urlRocketChat } from 'src/util/config';
import { limitText } from 'src/common/limitText';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    borderRadius: '10px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    alignItems: 'center',
    ...boxShadow
  },
  rootCard: {
    border: '1px solid rgba(0,0,0,0.1)',
    boxShadow: 'none !important',
    borderRadius: '10px !important',
    height: '100%',
    minHeight: '190px'
  },
  textNodata: {
    margin: 20,
    color: '#65676b',
    fontSize: 20,
    fontWeight: 700,
    textAlign: 'center'
  },
  boxParent: {
    display: 'flex',
    width: '100%',
    justifyContent: 'center',
    height: '100%'
  },
  itemFlex: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  cardLink: {
    display: 'flex',
    flexDirection: 'row',
    padding: '0px 10px 5px 16px'
  },
  itemLink: {
    display: 'flex',
    flexDirection: 'column',
    padding: '15px 16px 0px',
    justifyContent: 'center'
  },
  categoryItem: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center'
  }
}));

const PageLiked = (props: any) => {
  const classes = useStyles();
  const theme: any = useTheme();
  const dispatch = useDispatch();
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  const listReport = useSelector(
    (state: any) => state.socialReportReducer.listReport
  );
  const [countPages, setCountPages] = useState<any>(0);
  const [page, setPage] = useState<any>(1);
  const [activities, setActivities] = useState<any>([]);
  const [hasMore, setHasMore] = useState<any>(true);
  const [pageSelected, setPageSelected] = useState<any>(null);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [sortDirection, setSortDirection] = useState<any>('asc');
  const [openCUPost, setOpenCUPost] = useState<any>(false);
  const [openDialogBlock, setOpenDialogBlock] = useState<any>(false);
  const [tempState, setTempState] = useState<any>([]);
  const noneMobile = useMatchMedia('(min-width:947px)', true);
  const rocketId = useSelector((state: any) => state.meReducer.info).id || '';
  const [openDialogReport, setOpenDialogReport] = React.useState(false);
  let { id } = useParams() as any;
  const [openDialogCreateCollection, setOpenDialogCreateCollection] =
    React.useState<any>(null);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState({
    code: 200,
    message: ''
  });
  const handleCreateChatPage = async (data: any) => {
    try {
      let response = await createRoomChatPage({ prid: data.page.id });
      const db: any = await new Dexie(`chat_emso_db_${rocketId}`);
      db.version(1).stores({
        conversations: '++rid',
        conversations_pinned: '++rid'
      });
      if (response.status === 200) {
        const roomId = response.data.discussion?._id;

        dispatch(getMessageAutomatic(response.data.automatic_reply));

        const res = await getSubscriptionRoom(roomId);
        dispatch(selectedUserBoxChat(res.data.subscription));
      }
    } catch (err) {}
  };

  const MAXIMUM_DATA_PER_RETURN = 10;
  const fetchListPageFollowLike = async (pageLoad, sort) => {
    const response = await getListLikedFollowedPages(meInfo?.id, {
      page: pageLoad,
      sort_direction: sort
    });

    if (response.status === 200) {
      const { data } = response;
      const newData = data?.data;

      setCountPages(data?.meta?.total);
      setHasMore(newData.length >= MAXIMUM_DATA_PER_RETURN);

      if (newData.length > 0) {
        if (pageLoad === 1) {
          setActivities(newData);
        } else {
          setActivities(preValue => {
            let temp = cloneDeep(preValue);
            return temp.concat(data.data);
          });
        }
      } else {
        setHasMore(false);
      }
    }
  };

  // useEffect(() => {
  //   setPage(1);
  // }, []);

  useEffect(() => {
    loadActivity(page, sortDirection);
  }, [page, sortDirection]);

  const funcLoad = () => {
    setPage(preValue => {
      return preValue + 1;
    });
  };

  const loadActivity = React.useCallback(
    (pageLoad, sort) => {
      if (meInfo.id && pageLoad !== 0) {
        fetchListPageFollowLike(pageLoad, sort);
      }
    },
    [meInfo.id]
  );

  const handleBlockPage = async (id: any) => {
    let response = await blockPages({ page_id: id });
    if (response.status === 200) {
      setPage(1);
    }
    setOpenDialogBlock(false);
  };

  const handleLikeFollowPage = async (id: any, type: any) => {
    let response = await likeFollowPage(id, type);
    if (response.status === 200) {
      if (tempState?.find((el: any) => el.id === id)) {
        setTempState(prev =>
          prev?.map((el: any) =>
            el.id === id
              ? {
                  id: id,
                  like:
                    type === 'likes' ? true : type === 'unlikes' ? false : null,
                  follow:
                    type === 'follows'
                      ? true
                      : type === 'unfollows'
                      ? false
                      : null
                }
              : el
          )
        );
      } else {
        setTempState(prev =>
          prev.concat([
            {
              id: id,
              like: type === 'likes' ? true : type === 'unlikes' ? false : null,
              follow:
                type === 'follows' ? true : type === 'unfollows' ? false : null
            }
          ])
        );
      }
    }
  };

  const handleUnbookmark = async (data: any) => {
    try {
      let res = await crudBookmarkApi('DELETE', null, data, '1', null);
      if (res.status === 200) {
        setActivities(prev =>
          prev.map(item => {
            if (item.page.id === pageSelected.id) {
              return {
                ...item,
                page: {
                  ...item.page,
                  bookmarked: res.data.bookmarked
                }
              };
            } else {
              return item;
            }
          })
        );
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Bỏ lưu thành công.'
        });
      }
    } catch (e) {
      setOpenSnackbar(true);
      setNoti({
        code: 200,
        message: 'Bỏ lưu thất bại.Vui lòng thử lại sau!'
      });
    }
  };

  const optionAction = (el: any) => {
    let pageInfo = el.page;
    return [
      [
        {
          id: 'like',
          label:
            tempState?.find(item => item.id === pageInfo.id)?.like === true
              ? 'Đã thích'
              : tempState?.find(item => item.id === pageInfo.id)?.like === false
              ? 'Thích'
              : pageInfo?.page_relationship?.like
              ? 'Đã thích'
              : 'Thích',
          icon: 'fa-light fa-thumbs-up',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            if (
              tempState?.find((item: any) => item.id === pageInfo.id)?.like ===
              true
            ) {
              handleLikeFollowPage(pageInfo.id, 'unlikes');
            } else if (
              tempState?.find((item: any) => item.id === pageInfo.id)?.like ===
              false
            ) {
              handleLikeFollowPage(pageInfo.id, 'likes');
            } else if (pageInfo.page_relationship?.like) {
              handleLikeFollowPage(pageInfo.id, 'unlikes');
            } else {
              handleLikeFollowPage(pageInfo.id, 'likes');
            }
          }
        },
        {
          id: 'follow',
          label:
            tempState?.find((item: any) => item.id === pageInfo.id)?.follow ===
            true
              ? 'Đã theo dõi'
              : tempState.find((item: any) => item.id === pageInfo.id)
                  ?.follow === false
              ? 'Theo dõi'
              : el.page?.page_relationship?.following
              ? 'Đã theo dõi'
              : 'Theo dõi',
          icon: 'fa-light fa-calendar-plus',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },

          action: () => {
            if (
              tempState?.find((item: any) => item.id === pageInfo.id)
                ?.follow === true
            ) {
              handleLikeFollowPage(pageInfo.id, 'unfollows');
            } else if (
              tempState?.find((item: any) => item.id === pageInfo.id)
                ?.follow === false
            ) {
              handleLikeFollowPage(el.page.id, 'follows');
            } else if (el.page.page_relationship?.following) {
              handleLikeFollowPage(el.page.id, 'unfollows');
            } else {
              handleLikeFollowPage(pageInfo.id, 'follows');
            }
          }
        },
        {
          id: 'save',
          label: el?.page?.bookmarked ? 'Bỏ lưu trang' : 'Lưu trang',
          icon: 'fa-light fa-note',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            if (!pageInfo?.bookmarked) {
              setOpenDialogCreateCollection(2);
            } else {
              handleUnbookmark({ bookmark_id: pageInfo?.id });
            }
          }
        },
        {
          id: 'share',
          label: 'Chia sẻ',
          icon: 'fa-light fa-share',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setPageSelected(pageInfo);
            setOpenCUPost(true);
          }
        },
        {
          id: 'invite',
          label: 'Mời bạn bè',
          icon: 'fa-light fa-envelope-open-text',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setOpenDialogInvite(true);
          }
        },
        {
          id: 'ban',
          label: 'Chặn trang',
          icon: 'fa-light fa-ban',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setOpenDialogBlock(true);
            setPageSelected(pageInfo);
          }
        },
        {
          id: 'report',
          label: 'Báo cáo trang',
          icon: 'fa-light fa-message-exclamation',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setOpenDialogReport(true);
          }
        }
      ]
    ];
  };
  const optionActionAdmin = (el: any) => {
    let pageInfo = el.page;
    return [
      [
        {
          id: 'like',
          label:
            tempState?.find(item => item.id === pageInfo.id)?.like === true
              ? 'Đã thích'
              : tempState?.find(item => item.id === pageInfo.id)?.like === false
              ? 'Thích'
              : pageInfo?.page_relationship?.like
              ? 'Đã thích'
              : 'Thích',
          icon: 'fa-light fa-thumbs-up',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            if (
              tempState?.find((item: any) => item.id === pageInfo.id)?.like ===
              true
            ) {
              handleLikeFollowPage(pageInfo.id, 'unlikes');
            } else if (
              tempState?.find((item: any) => item.id === pageInfo.id)?.like ===
              false
            ) {
              handleLikeFollowPage(pageInfo.id, 'likes');
            } else if (pageInfo.page_relationship?.like) {
              handleLikeFollowPage(pageInfo.id, 'unlikes');
            } else {
              handleLikeFollowPage(pageInfo.id, 'likes');
            }
          }
        },
        {
          id: 'follow',
          label:
            tempState?.find((item: any) => item.id === pageInfo.id)?.follow ===
            true
              ? 'Đã theo dõi'
              : tempState.find((item: any) => item.id === pageInfo.id)
                  ?.follow === false
              ? 'Theo dõi'
              : el.page?.page_relationship?.following
              ? 'Đã theo dõi'
              : 'Theo dõi',
          icon: 'fa-light fa-calendar-plus',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },

          action: () => {
            if (
              tempState?.find((item: any) => item.id === pageInfo.id)
                ?.follow === true
            ) {
              handleLikeFollowPage(pageInfo.id, 'unfollows');
            } else if (
              tempState?.find((item: any) => item.id === pageInfo.id)
                ?.follow === false
            ) {
              handleLikeFollowPage(el.page.id, 'follows');
            } else if (el.page.page_relationship?.following) {
              handleLikeFollowPage(el.page.id, 'unfollows');
            } else {
              handleLikeFollowPage(pageInfo.id, 'follows');
            }
          }
        },
        {
          id: 'save',
          label: el?.page?.bookmarked ? 'Bỏ lưu trang' : 'Lưu trang',
          icon: 'fa-light fa-note',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            if (!pageInfo?.bookmarked) {
              setOpenDialogCreateCollection(2);
            } else {
              handleUnbookmark({ bookmark_id: pageInfo?.id });
            }
          }
        },
        {
          id: 'share',
          label: 'Chia sẻ',
          icon: 'fa-light fa-share',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setPageSelected(pageInfo);
            setOpenCUPost(true);
          }
        },
        {
          id: 'invite',
          label: 'Mời bạn bè',
          icon: 'fa-light fa-envelope-open-text',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            setOpenDialogInvite(true);
          }
        }
      ]
    ];
  };

  const optionSort = [
    [
      {
        id: 'asc',
        label: 'Thích sớm nhất trước',
        action: () => {
          if (sortDirection === 'desc') {
            setPage(1);
          }
          setActivities([]);
          setSortDirection('asc');
        },
        checkbox: true
      },
      {
        id: 'desc',
        label: 'Đã thích gần đây trước',
        action: () => {
          if (sortDirection === 'asc') {
            setPage(1);
          }
          setActivities([]);
          setSortDirection('desc');
        },
        checkbox: true
      }
    ]
  ];

  return (
    <Box
      className={classes.root}
      sx={{
        maxWidth: noneMobile ? '868px' : '800px',
        padding: noneMobile ? '15px' : '8px',
        width: '95%',
        backgroundColor: 'background.primary',
        marginTop: '10px'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'space-between',
          width: '100%',
          padding: '10px 5px'
        }}
      >
        <Typography variant="h6" fontWeight={700}>
          Tất cả các Trang bạn thích hoặc theo dõi {`(${countPages})`}
        </Typography>
        <IconButtonOptions
          name="Sắp xếp"
          style={{ backgroundColor: 'background.primary' }}
          styleNameButton={{
            color: buttonColor.backgroundColor,
            fontWeight: '500 !important'
          }}
          openPopup={true}
          options={optionSort}
          optionCheckDefault={'asc'}
        />
      </div>

      {activities.length === 0 && hasMore === false && (
        <Typography className={classes.textNodata}>
          Chưa có bài viết nào
        </Typography>
      )}
      <div id="boxParent" className={classes.boxParent}>
        <div
          className="infinite-scroll-component__outerdiv"
          style={{ width: '100%', height: '100%' }}
        >
          <InfiniteScroll
            dataLength={activities.length + 15}
            next={funcLoad}
            hasMore={hasMore}
            loader={<SkeletonPageLiked />}
            style={{ overflow: 'hidden', width: '100%' }}
            scrollThreshold={'50%'}
          >
            <div id="boxSon">
              <Grid container spacing={1}>
                {activities.length
                  ? activities?.map((el: any) => (
                      <Grid key={el.page.id} item xs={12} lg={6}>
                        <Card
                          sx={{
                            marginTop: '0px',
                            borderRadius: '15px',
                            width: '100%',
                            padding: '20px 0px',
                            ...boxShadow
                          }}
                        >
                          <div className={classes.itemFlex}>
                            <CardContent className={classes.cardLink}>
                              <Link
                                href={`/page/${
                                  el.page?.username
                                    ? el.page.username
                                    : el.page.id
                                }`}
                              >
                                <AvatarSocial
                                  type="feed"
                                  avatarObj={
                                    el?.page?.avatar_media ??
                                    meInfo?.avatar_static
                                  }
                                  style={{
                                    marginTop: '10px ',
                                    height: 80,
                                    width: 80
                                  }}
                                  isPopup
                                  object={el?.page}
                                />
                              </Link>
                              <div className={classes.itemLink}>
                                <Link
                                  gutterBottom
                                  variant="body1"
                                  color="inherit"
                                  underline="hover"
                                  sx={{
                                    fontWeight: '700',
                                    marginBottom: 0,
                                    marginTop: '5px'
                                  }}
                                  href={`/page/${
                                    el.page?.username
                                      ? el.page.username
                                      : el.page.id
                                  }`}
                                >
                                  {limitText(el?.page?.title, 40)}
                                </Link>
                                <div className={classes.categoryItem}>
                                  <Typography
                                    fontSize={13}
                                    variant="caption"
                                    color="#65676b"
                                  >
                                    {el?.page?.page_categories?.length
                                      ? el.page.page_categories[0]?.text
                                      : null}
                                  </Typography>
                                </div>
                              </div>
                            </CardContent>
                            <CardActions
                              onMouseEnter={() => setPageSelected(el.page)}
                            >
                              <IconButtonOptions
                                icon={
                                  <i
                                    style={{
                                      fontSize: '16px',
                                      fontWeight: '500'
                                    }}
                                    className="fa-solid fa-ellipsis"
                                  ></i>
                                }
                                openPopup={true}
                                style={{ margin: '0px 0px 0px 7px' }}
                                options={() =>
                                  el?.page?.page_relationship?.role ===
                                    'admin' ||
                                  el?.page?.page_relationship?.role ===
                                    'moderator'
                                    ? optionActionAdmin(el)
                                    : optionAction(el)
                                }
                                styleListMenu={{
                                  minWidth: '340px'
                                }}
                                stylePopup={{ marginTop: '5px' }}
                                action={() => setPageSelected(el.page)}
                              />
                            </CardActions>
                          </div>
                          <CardActions>
                            <ButtonCustom
                              label="Gửi tin nhắn"
                              style={{ width: '100%' }}
                              action={() => handleCreateChatPage(el)}
                            />
                          </CardActions>
                        </Card>
                      </Grid>
                    ))
                  : null}
              </Grid>
            </div>
          </InfiniteScroll>
        </div>
      </div>

      {openDialogInvite && (
        <DialogInvite
          open={openDialogInvite}
          setOpen={setOpenDialogInvite}
          pageInfo={pageSelected}
        />
      )}
      <CUPost
        type="header-post"
        page={pageSelected}
        openCUPost={openCUPost}
        setOpenCUPost={setOpenCUPost}
      />
      {!!pageSelected && (
        <DialogConfirm
          title={`Xác nhận chặn ${pageSelected?.title}`}
          alignText={'center'}
          contentDialog={
            <Typography sx={{ fontSize: 15, fontWeight: 500 }}>
              Bạn có chắc chắn muốn chặn {pageSelected?.title} không?
              <br /> {pageSelected?.title} sẽ không thể:
              <br /> • Tương tác với bài viết của bạn <br />• Thích hoặc phản
              hồi bình luận của bạn <br />
              Chặn {pageSelected?.title} sẽ: <br />• Không cho bạn nhắn tin hoặc
              đăng lên dòng thời gian của họ <br />• Bỏ thích và bỏ theo dõi
              trang
              <br /> {pageSelected?.title} vẫn có thể xuất hiện trong Bảng tin
              nếu bạn bè bạn chia sẻ hoặc tương tác với Trang này. Ngoài ra,
              Trang vẫn có thể tương tác với bất kỳ bài viết hoặc bình luận nào
              về các sự kiện mà họ tổ chức.
            </Typography>
          }
          open={openDialogBlock}
          handleClose={() => setOpenDialogBlock(false)}
          action={() => {
            handleBlockPage(pageSelected.id);
          }}
          labelButton={'Chặn'}
        />
      )}
      {openDialogReport && (
        <DialogReport
          open={openDialogReport}
          handleClose={() => setOpenDialogReport(false)}
          title={'Báo cáo'}
          headerText={'Tìm hỗ trợ hoặc báo cáo Trang'}
          headerSubText={'Hãy giúp chúng tôi hiểu chuyện gì đang xảy ra.'}
          listCategoriesReport={listReport}
          postReport={pageSelected}
          typeReport="page"
        />
      )}

      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti.code}
          message={noti.message}
        />
      )}

      {openDialogCreateCollection && (
        <DialogCreateCollectionSaved
          open={openDialogCreateCollection}
          handleClose={() => {
            setOpenDialogCreateCollection(null);
          }}
          bookmarkId={pageSelected?.id}
          entityType="Page"
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
          setData={setActivities}
        />
      )}
    </Box>
  );
};

export default PageLiked;
