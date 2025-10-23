import React, { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import {
  Avatar,
  Box,
  Card,
  CardActions,
  CardContent,
  Grid,
  InputBase,
  Link,
  Rating,
  Theme,
  Typography
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { cloneDeep } from 'lodash';
import { useSelector } from 'react-redux';
import {
  createFeedbacksPage,
  deleteFeedbacksPage,
  getFeedbacksPage
} from 'src/apis/socialPages.api';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonCustom from 'src/components/Button/Button';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';
import { useTheme } from '@mui/styles';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'start',
    marginBottom: 30,
    width: '100%'
  },
  wrapHeader: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: '10px 10px 0px 10px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: 20,
    ...boxShadow
  },
  wrapLoadMore: {
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: 10
  }
}));

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  'label + &': {
    marginTop: theme.spacing(3)
  },
  '& .MuiInputBase-input': {
    borderRadius: 10,
    position: 'relative',
    border: '1px solid #ced4da',
    fontSize: 16,
    padding: '10px 12px',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow'
    ]),
    // Use the system font instead of the default Roboto font.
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
    '&:focus': {
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      borderColor: theme.palette.primary.main
    }
  }
}));

interface Props {
  pageId: any;
  pageInfo: any;
  rolePreviewEdit: RolePreviewEdit;
}

const PageDetailReview = (props: Props) => {
  const classes = useStyles();
  const { pageId, pageInfo, rolePreviewEdit } = props;
  const [page, setPage] = useState<any>(0);
  const [activities, setActivities] = useState<any>([]);
  const [hasMore, setHasMore] = useState<any>(true);
  const [feedback, setFeedback] = React.useState({
    rating: 5,
    content: ''
  });
  const meInfo = useSelector((state: any) => state.meReducer.info) || {};
  const [openDialogDelete, setOpenDialogDelete] = React.useState<any>(null);
  const isDesktopResolution = useMatchMedia('(min-width:1500px)', true);
  const [idFeedbackChoose, setIdFeedbackChoose] = React.useState<any>(null);
  useEffect(() => {
    loadActivity(page);
  }, [page]);

  const theme: any = useTheme();
  const fetchListPageFollowLike = async (pageLoad: any) => {
    let response: any = await getFeedbacksPage(pageId, {
      page: pageLoad
    });
    if (response.status === 200) {
      let { data } = response;
      if (data.length > 0 && pageLoad === 1) {
        setActivities(data);
      } else if (data.length === 0) {
        if (pageLoad <= 1) {
          setActivities(data);
        }
        setHasMore(false);
      } else if (data.length > 0 && pageLoad > 1) {
        setActivities(preValue => {
          let temp = cloneDeep(preValue);
          return temp.concat(data);
        });
      }
    }
  };

  useEffect(() => {
    setPage(1);
  }, []);

  const funcLoad = () => {
    setPage(preValue => {
      return preValue + 1;
    });
  };

  const loadActivity = React.useCallback(pageLoad => {
    fetchListPageFollowLike(pageLoad);
  }, []);

  const handleCreateReview = async () => {
    let response = await createFeedbacksPage(pageId, feedback);

    if (response.status === 200) {
      setFeedback({
        rating: 5,
        content: ''
      });
      setPage(1);
      setHasMore(true);
    } else {
      console.log('thất bại');
    }
    handleClose();
  };

  const handleDeleteReview = async () => {
    let response = await deleteFeedbacksPage(pageId, idFeedbackChoose);

    if (response.status === 200) {
      setFeedback({
        rating: 5,
        content: ''
      });
      loadActivity(1); //Reload default page
    } else {
      console.log('thất bại');
    }
    handleClose();
  };

  const handleClose = () => {
    setIdFeedbackChoose(null);
    setOpenDialogDelete(null);
  };

  const renderReview = (review: any) => {
    return (
      <Grid xs={12} sx={{ minWidth: '450px' }}>
        <Card
          sx={{
            marginTop: '10px',
            borderRadius: '15px',
            width: '100% !important',
            ...boxShadow
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '5px 10px'
            }}
          >
            <CardContent
              sx={{
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <Link href={`/user/${review.account.id}`}>
                <Avatar
                  aria-label="recipe"
                  src={
                    review?.account?.avatar_media
                      ? review.account.avatar_media.show_url ||
                        review.account.avatar_media.preview_url
                      : meInfo?.avatar_static
                  }
                  style={{
                    height: 40,
                    width: 40
                  }}
                ></Avatar>
              </Link>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '0px 16px ',
                  justifyContent: 'center'
                }}
              >
                <Link
                  gutterBottom
                  variant="body1"
                  color="inherit"
                  underline="hover"
                  sx={{
                    fontWeight: '700',
                    marginBottom: 0
                  }}
                  href={`/user/${review.account.id}`}
                >
                  {review?.account?.display_name}
                </Link>
                <Rating
                  name="read-only"
                  readOnly
                  value={review?.rating ? review?.rating : 0}
                  sx={{ fontSize: 18, color: '#ff3131' }}
                />
              </div>
            </CardContent>
            <CardActions>
              {meInfo?.id === review.account.id && (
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
                  style={{
                    margin: '0px 0px 0px 7px',
                    backgroundColor:
                      theme.palette.mode === 'light' ? '#fff' : '#4B4B4B',
                    borderRadius: '50%',
                    width: 36
                  }}
                  options={[
                    [
                      {
                        id: 'delete',
                        label: 'Xóa đánh giá',
                        action: () => {
                          setIdFeedbackChoose(review?.id);
                          setOpenDialogDelete('delete_review');
                        }
                      }
                    ]
                  ]}
                  styleListMenu={{
                    minWidth: '340px'
                  }}
                  stylePopup={{ marginTop: '5px' }}
                />
              )}
            </CardActions>
          </div>
          <div
            style={{
              display: 'flex',
              padding: '5px 30px 20px'
            }}
          >
            <Typography
              fontSize={20}
              variant="body2"
              color="#65676b"
              style={{ width: '100%', wordBreak: 'break-all' }}
            >
              {review?.content ? review.content : null}
            </Typography>
          </div>
        </Card>
      </Grid>
    );
  };

  return (
    <Box
      className={classes.root}
      sx={{
        flexDirection: isDesktopResolution ? 'row' : 'column'
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: isDesktopResolution ? '490px' : '100%',
          margin: isDesktopResolution ? '20px' : '20px 0px 0px'
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            padding: '15px 15px',
            borderRadius: '10px',
            backgroundColor: 'background.primary',
            ...boxShadow
          }}
        >
          <Typography
            sx={{ fontSize: 20, fontWeight: '700', marginBottom: '-10px' }}
          >
            Đề xuất và đánh giá
          </Typography>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <i
              className="fa-solid fa-star"
              style={{ fontSize: 20, color: '#ff3131' }}
            ></i>
            <div style={{ flexDirection: 'column' }}>
              <Typography
                sx={{
                  fontSize: 20,
                  fontWeight: '700',
                  margin: '15px 10px -5px 10px'
                }}
              >
                {pageInfo?.rating?.toFixed(1)}/5
              </Typography>
              <Typography
                variant="caption"
                sx={{ fontSize: 14, margin: '-5px 10px 0px 10px' }}
              >
                Dựa trên đánh giá của {pageInfo.review_count} người
              </Typography>
            </div>
          </div>
        </Box>
        {!rolePreviewEdit.page_owner_id && (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              padding: '15px 15px',
              borderRadius: '10px',
              marginTop: '20px',
              backgroundColor: 'background.primary',
              ...boxShadow
            }}
          >
            <Typography
              sx={{ fontSize: 18, fontWeight: '700', marginBottom: '10px' }}
            >
              Đề xuất và đánh giá của bạn về trang này
            </Typography>
            <Typography
              sx={{
                fontSize: 16,
                fontWeight: '700',
                margin: '0px 0px 10px 5px'
              }}
              component="legend"
            >
              Điểm đánh giá
            </Typography>
            <Rating
              name="simple-controlled"
              value={feedback.rating}
              onChange={(event: any, newValue: any) => {
                let currentFeedback: any = feedback;
                setFeedback({ ...currentFeedback, rating: newValue });
              }}
              sx={{ fontSize: 36, color: '#ff3131' }}
            />
            <Typography
              sx={{ fontSize: 16, fontWeight: '700', margin: '10px 5px' }}
              component="legend"
            >
              Đề xuất
            </Typography>
            <BootstrapInput
              fullWidth
              placeholder={'Đề xuất của bạn'}
              multiline
              rows={5}
              value={feedback.content}
              onChange={(event: any) => {
                let curentFeedback: any = feedback;
                setFeedback({ ...curentFeedback, content: event.target.value });
              }}
            />
            <ButtonCustom
              label="Gửi đánh giá"
              icon={null}
              style={{
                display: 'flex',
                marginTop: '10px',
                width: '100%',
                fontSize: 14,
                minWidth: 140,
                backgroundColor: buttonColor.backgroundColor,
                color: ' #e7f3ff'
              }}
              action={() => setOpenDialogDelete('create_review')}
            />
          </Box>
        )}
      </div>
      {(activities.length === 0 && hasMore === false ? true : false) && (
        <Box
          className={classes.wrapHeader}
          sx={{ ...boxShadow, backgroundColor: 'background.primary' }}
        >
          <Typography
            sx={{
              margin: '20px',
              fontSize: 20,
              fontWeight: 700,
              textAlign: 'center',
              width: '100%'
            }}
          >
            Chưa có đánh giá
          </Typography>
        </Box>
      )}
      {activities.length !== 0 && (
        <div className={classes.wrapLoadMore}>
          <InfiniteScroll
            dataLength={activities.length}
            next={funcLoad}
            hasMore={hasMore}
            loader={<></>}
            style={{ overflow: 'hidden' }}
            scrollThreshold={'100%'}
          >
            {activities.map((el: any) => renderReview(el))}
          </InfiniteScroll>
        </div>
      )}
      {openDialogDelete && (
        <DialogConfirmDelete
          open={openDialogDelete}
          handleClose={handleClose}
          title={
            openDialogDelete === 'create_review'
              ? 'Nhận xét và đề xuất Trang'
              : 'Xóa đề xuất và đánh giá Trang'
          }
          text={
            openDialogDelete === 'create_review'
              ? 'Bạn có chắc chắn muốn gửi đề xuất và đánh giá này.'
              : 'Bạn có chắc chắn muốn xóa đề xuất và đánh giá này.'
          }
          action={
            openDialogDelete === 'create_review'
              ? handleCreateReview
              : handleDeleteReview
          }
          labelButton={
            openDialogDelete === 'create_review' ? 'Xác nhận' : 'Xóa'
          }
        />
      )}
    </Box>
  );
};

export default PageDetailReview;
