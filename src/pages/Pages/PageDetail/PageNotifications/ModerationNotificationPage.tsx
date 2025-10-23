import React, { useState } from 'react';
import { makeStyles } from '@mui/styles';
import { Theme, Typography, Divider, Skeleton, Box } from '@mui/material';
import { boxShadow, buttonColor } from 'src/constants/styles';
// import PostTop from 'src/components/Feed/Post/PostItem/Top/Top';
// import PostCenter from 'src/components/Feed/Post/PostItem/Center/Center';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import bell from 'src/assets/images/group/bell_content.svg';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll';
import {
  approveStatusAlertApi,
  deleteStatusAlertApi,
  getStatusAlertsApi
} from 'src/apis/socialPages.api';
import { useDispatch } from 'react-redux';
import { updateTotalCensorshipDiary } from 'src/store/action/socialPageAction';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import TextCollapse from 'src/components/TextCollapse/Index';
import { handleTimeShow } from 'src/helpers/string';
import { useHistory } from 'react-router-dom';
import parse from 'html-react-parser';

const useStyles = makeStyles((theme: Theme) => ({
  divCreateRule: {
    ...boxShadow,
    borderRadius: 10,
    width: '100%',
    padding: 15,
    marginBottom: 20
  },
  divFlex: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  rootButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: '10px'
  },
  boxInfo: {
    marginLeft: '5px',
    padding: '5px 10px',
    backgroundColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C',
    borderRadius: '20px'
  }
}));

const ModerationNotificationPage = props => {
  const classes = useStyles();
  const { idPage } = props;
  const [listDelete, setListDelete] = useState<any>([]);
  const dispatch = useDispatch();
  const history = useHistory();
  const handleAction = async (type, idComment) => {
    let params = {
      comment_id: idComment
    };
    let response;
    if (type === 'approve_alert') {
      response = await approveStatusAlertApi(idPage, params);
    } else {
      response = await deleteStatusAlertApi(idPage, params);
    }
    if (response.status === 200) {
      dispatch(updateTotalCensorshipDiary(1));
      setListDelete(prev => prev.concat([idComment]));
    }
  };

  const renderItemNotification = (item: any, index: any) => {
    return listDelete.includes(item?.comment?.id) ? null : (
      <Box
        key={index}
        className={classes.divCreateRule}
        sx={{ backgroundColor: 'background.primary' }}
      >
        <Box
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '8px'
          }}
        >
          <Typography variant="h5" style={{ fontSize: '17px' }}>
            {item?.keywords?.length} từ khoá trong{' '}
            {item?.comment?.id ? 'bình luận' : 'bài viết'} này
          </Typography>
          <i
            style={{ fontSize: '20px', cursor: 'pointer' }}
            onClick={() => {
              history.push(
                `/${item?.status?.page?.id}/posts/${
                  item?.status?.in_reply_to_id ?? item?.status?.id
                }`
              );
            }}
            className="fa-solid fa-chevron-right"
          ></i>
        </Box>
        <Divider sx={{ marginBottom: '10px' }} />
        <Box style={{ display: 'flex', marginBottom: '10px' }}>
          <AvatarSocial
            type="feed"
            avatarObj={
              item?.comment?.page_owner
                ? item?.comment?.page_owner?.avatar_media
                : item?.comment?.account?.avatar_media
            }
            style={{ height: 32, width: 32 }}
            isPopup="true"
            object={
              item?.comment?.page_owner
                ? item?.comment?.page_owner
                : item?.comment?.account
            }
          />
          {item?.comment?.in_reply_to_id ? (
            <Box className={classes.boxInfo}>
              <NameSocial
                post={item?.comment}
                isPopup="true"
                name={
                  item?.comment?.page_owner
                    ? item?.comment?.page_owner?.title
                    : item?.comment?.account?.display_name
                }
                object={
                  item?.comment?.page_owner
                    ? item?.comment?.page_owner
                    : item?.comment?.account
                }
                style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: 'inherit',
                  '&:hover': {
                    textDecoration: 'underline',
                    cursor: 'pointer'
                  }
                }}
              />
              <Typography component="p">
                {item?.comment?.comment_tags?.length > 0 ? (
                  <TextCollapse
                    type={true}
                    data={item?.comment?.content}
                    status_tags={item?.comment?.comment_tags}
                    info={item?.comment}
                  />
                ) : (
                  parse(item?.comment?.content?.text ?? item?.comment?.content)
                )}
              </Typography>
            </Box>
          ) : (
            <Box sx={{ marginLeft: '10px' }}>
              <NameSocial
                post={item?.comment}
                isPopup="true"
                name={
                  item?.comment?.page_owner
                    ? item?.comment?.page_owner?.title
                    : item?.comment?.account?.display_name
                }
                object={
                  item?.comment?.page_owner
                    ? item?.comment?.page_owner
                    : item?.comment?.account
                }
                style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: 'inherit',
                  '&:hover': {
                    textDecoration: 'underline',
                    cursor: 'pointer'
                  }
                }}
              />
            </Box>
          )}
        </Box>
        <Box sx={{ marginBottom: '10px' }}>
          {item?.comment?.id ? (
            <Typography component="p" sx={{ fontSize: '18px' }}>
              {item?.comment?.comment_tags?.length > 0 ? (
                <TextCollapse
                  type={true}
                  data={item?.comment?.content}
                  status_tags={item?.comment?.comment_tags}
                  info={item?.comment}
                />
              ) : typeof (
                  item?.comment?.content?.text ?? item?.comment?.content
                ) === 'string' ? (
                parse(item?.comment?.content?.text ?? item?.comment?.content)
              ) : null}
            </Typography>
          ) : null}
        </Box>
        <Typography component="p" style={{ fontSize: '12px' }}>
          {handleTimeShow(item?.comment?.created_at)}
        </Typography>
        <Divider sx={{ marginBottom: '10px' }} />
        <div className={classes.rootButton}>
          <div style={{ width: 150, marginRight: 20 }}>
            <ButtonInherit
              label="Giữ lại"
              action={() => handleAction('approve_alert', item?.comment?.id)}
              color={buttonColor.backgroundColor}
              fullWidth
            />
          </div>
          <div style={{ width: 150 }}>
            <ButtonInherit
              fullWidth
              label={item?.comment?.id ? 'Gỡ bình luận' : 'Gỡ bài viết'}
              action={() => handleAction('delete_alert', item?.comment?.id)}
            />
          </div>
        </div>
      </Box>
    );
  };

  return (
    <Box style={{ minWidth: '380px' }}>
      <Box
        sx={{
          backgroundColor: 'background.primary',
          ...boxShadow,
          borderRadius: '10px',
          padding: '15px',
          margin: '20px 0px',
          width: '100%'
        }}
      >
        <div style={{ flexWrap: 'wrap', width: '100%' }}>
          <Typography variant="h6">Nhật ký kiểm duyệt</Typography>
          <Typography variant="body1">
            Xem tất cả các bài viết cần kiểm duyệt
          </Typography>
        </div>
      </Box>
      <SocialInfinityScroll
        renderItem={(event: any, index: any) =>
          renderItemNotification(event, index)
        }
        typeLoadMore="page"
        limit={10}
        apiGetData={getStatusAlertsApi}
        infoRequest={idPage}
        styleRoot={{ boxSizing: 'border-box' }}
        loader={
          <Skeleton
            animation="wave"
            height={50}
            width="100%"
            sx={{ bgcolor: '#f0f0f0' }}
          />
        }
        styleNodata={{
          justifyContent: 'center'
        }}
        noData={
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <img
              src={bell}
              alt="file"
              style={{ width: '112px', height: ' 112px' }}
            />
            <Typography
              style={{
                margin: '20px 0px 6px',
                color: '#65676b',
                fontSize: 20,
                fontWeight: 700,
                textAlign: 'center'
              }}
            >
              Không có thông báo kiểm duyệt nào
            </Typography>
            <Typography
              style={{
                color: '#65676b',
                fontSize: 18,
                textAlign: 'center'
              }}
            >
              Không có bài viết hoặc bình luận nào kích hoạt thông báo mà bạn đã
              thiết lập.
            </Typography>
          </div>
        }
        listDelete={listDelete}
      />
    </Box>
  );
};

export default ModerationNotificationPage;
