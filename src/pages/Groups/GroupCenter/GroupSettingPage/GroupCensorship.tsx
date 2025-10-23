import React from 'react';
import { makeStyles } from '@mui/styles';
import { Theme, Typography, Button, Divider, Box } from '@mui/material';
import { boxShadow, buttonColor, buttonStyle } from 'src/constants/styles';
import DialogCensorship from 'src/components/Dialog/DialogReportCensorship';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { CRUDReportCensorshipGroupApi } from 'src/apis/socialGroup';
import { getCensorshipReq } from 'src/store/action/socialGroupAction';
import { useSelector, useDispatch } from 'react-redux';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import { useHistory } from 'react-router-dom';
import { handleTimeShow } from 'src/helpers/string';
import parse from 'html-react-parser';
import TextCollapse from 'src/components/TextCollapse/Index';

const useStyles = makeStyles((theme: Theme) => ({
  divCreateRule: {
    ...boxShadow,
    borderRadius: 10,
    width: '45%',
    padding: 15,
    [theme.breakpoints.down('xl')]: {
      width: '60%'
    },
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
    justifyContent: 'flex-end'
  },
  boxInfo: {
    marginLeft: '5px',
    padding: '5px 10px',
    backgroundColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C',
    borderRadius: '20px'
  }
}));

const GroupCensorship = ({ censorShipReports }) => {
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);
  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};
  const dispatch = useDispatch();
  const [isLoadingAction, setIsLoadingAction] = React.useState({
    approve: false,
    reject: false
  });
  const [itemSelected, setItemSelected] = React.useState<any>(null);
  const history = useHistory();
  const handleAction = async (type, idStatus, idComment = null) => {
    let link = type === 'post' ? 'approve' : '';
    let params =
      type === 'post'
        ? {}
        : {
            status_id: idStatus,
            comment_id: idComment
          };
    let data =
      type !== 'post'
        ? {}
        : {
            status_id: idStatus,
            comment_id: idComment
          };
    let res = await CRUDReportCensorshipGroupApi(
      type,
      groupSelected.id,
      params,
      data,
      link
    );
    if (res.status === 200) {
      dispatch(getCensorshipReq(groupSelected.id));
      setIsLoadingAction({
        approve: false,
        reject: false
      });
    }
  };

  return (
    <>
      <Box
        className={classes.divCreateRule}
        sx={{ backgroundColor: 'background.primary' }}
      >
        <div className={classes.divFlex}>
          <Typography variant="h6">
            {censorShipReports.length} loại cảnh báo
          </Typography>
          <Button
            style={{ ...buttonStyle, textTransform: 'none' }}
            onClick={() => setOpen(true)}
          >
            Chỉnh sửa cảnh báo
          </Button>
        </div>
      </Box>

      {censorShipReports?.map((item: any, index) => (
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
              {item?.keywords?.length} từ khoá
            </Typography>
            <i
              style={{ fontSize: '20px', cursor: 'pointer' }}
              onClick={() => {
                history.push(
                  `/${item.status.group.id}/posts/${
                    item.status.in_reply_to_id ?? item.status.id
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
                item.comment?.id
                  ? item.comment.page_owner
                    ? item.comment.page_owner.avatar_media
                    : item.comment.account.avatar_media
                  : item.status.page_owner
                  ? item.status.page_owner.avatar_media
                  : item.status.account.avatar_media
              }
              style={{ height: 32, width: 32 }}
              isPopup="true"
              object={
                item.comment?.id
                  ? item.comment.page_owner
                    ? item.comment.page_owner
                    : item?.comment.account
                  : item.status.page_owner
                  ? item.status.page_owner
                  : item?.status.account
              }
            />
            {item?.comment?.id ? (
              <Box className={classes.boxInfo}>
                <NameSocial
                  post={item?.status}
                  isPopup="true"
                  name={
                    item?.comment?.id
                      ? item.comment.page_owner
                        ? item.comment.page_owner.title
                        : item?.comment?.account?.display_name
                      : item.status.page_owner
                      ? item.status.page_owner.title
                      : item?.status?.account?.display_name
                  }
                  object={
                    item?.comment?.id
                      ? item.comment.page_owner
                        ? item.comment.page_owner
                        : item?.comment.account
                      : item.status.page_owner
                      ? item.status.page_owner
                      : item?.status.account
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
                      data={item.comment?.content}
                      status_tags={item?.comment?.comment_tags}
                      info={item?.comment}
                    />
                  ) : (
                    parse(item.comment?.content?.text ?? item.comment?.content)
                  )}
                </Typography>
              </Box>
            ) : (
              <Box sx={{ marginLeft: '10px' }}>
                <NameSocial
                  post={item?.status}
                  isPopup="true"
                  name={
                    item.status.page_owner
                      ? item.status.page_owner.title
                      : item?.status?.account?.display_name
                  }
                  object={
                    item.status.page_owner
                      ? item.status.page_owner
                      : item?.status.account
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
            {console.log(item.status)}
            {item?.status?.in_reply_to_id ? null : (
              <Typography component="p" sx={{ fontSize: '18px' }}>
                {item?.status?.status_tags?.length > 0 ? (
                  <TextCollapse
                    type={true}
                    data={''}
                    status_tags={item?.status?.status_tags}
                    info={item?.status}
                  />
                ) : (
                  parse(item.status?.content?.text ?? item.status?.content)
                )}
              </Typography>
            )}
          </Box>
          <Typography component="p" style={{ fontSize: '12px' }}>
            {handleTimeShow(item.comment?.created_at || item.status.created_at)}
          </Typography>
          <Divider sx={{ marginBottom: '10px' }} />
          <div className={classes.rootButton}>
            <div style={{ width: 150, marginRight: 20 }}>
              <ButtonInherit
                label="Giữ lại"
                action={() => {
                  handleAction('post', item.status.id);
                  setItemSelected(item);
                  setIsLoadingAction(prev => ({
                    ...prev,
                    approve: true
                  }));
                }}
                color={buttonColor.backgroundColor}
                fullWidth
                loading={
                  isLoadingAction.approve &&
                  itemSelected?.status?.id === item.status.id
                    ? true
                    : false
                }
                disabled={
                  isLoadingAction.reject &&
                  itemSelected?.status?.id === item.status.id
                    ? true
                    : false
                }
              />
            </div>
            <div style={{ width: 150 }}>
              <ButtonInherit
                fullWidth
                label="Gỡ"
                action={() => {
                  handleAction('delete', item.status.id, item.comment?.id);
                  setItemSelected(item);
                  setIsLoadingAction(prev => ({
                    ...prev,
                    reject: true
                  }));
                }}
                styleHover={{ color: '#333' }}
                loading={
                  isLoadingAction.reject &&
                  itemSelected?.status?.id === item.status.id
                }
                disabled={
                  isLoadingAction.approve &&
                  itemSelected?.status?.id === item.status.id
                    ? true
                    : false
                }
              />
            </div>
          </div>
        </Box>
      ))}

      <DialogCensorship open={open} setOpen={setOpen} />
    </>
  );
};

export default GroupCensorship;
