import {
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardMedia,
  Theme,
  Tooltip,
  Typography,
  useTheme
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import groupDefault from 'src/assets/images/group_cover.png';
import { useHistory } from 'react-router-dom';
import {
  addMemberGroupApi,
  deleteMemberGroupApi,
  responseRequestListAccountGroupApi
} from 'src/apis/socialGroup';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirmation from 'src/components/Dialog/DialogConfirmDelete';
import DialogQuestionGroup from 'src/components/Dialog/DialogQuestionGroup';
import { handleTimeShow } from 'src/helpers/string';
import { buttonColor } from 'src/constants/styles';

const useStyles = makeStyles((theme: Theme) => ({
  rootCard: {
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
    borderRadius: '8px !important',
    display: 'flex',
    alignItems: 'stretch',
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '100%',
    border: '1px solid rgba(0,0,0,0.1)'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  wrapImg: {
    borderRadius: 8
  }
}));

const GroupListItem = props => {
  const history = useHistory();
  const classes = useStyles();
  const theme = useTheme();
  const {
    group,
    styleCustom,
    type,
    typeItem,
    setListGroups,
    listGroups,
    styleCard
  } = props;
  const [openOut, setOpenOut] = React.useState(false);
  const [isMember, setIsMember] = React.useState<any>(-1);
  const [groupRelationShip, setGroupRelationShip] = React.useState<any>({});
  const [openQuestion, setOpenQuestion] = React.useState(false);
  let handleAddMember = async id => {
    let response: any;
    if (isMember === -1) {
      response = await addMemberGroupApi(id, {});
    } else {
      response = await deleteMemberGroupApi(id);
    }
    if (response.status === 200) {
      let data = response.data;
      if (data.member) {
        setIsMember(1);
      } else if (data.resquest) {
        setIsMember(0);
      } else {
        setIsMember(-1);
      }
    }
  };

  const handleAction = async (typeAction, data = null) => {
    let response;
    if (typeAction === 'cancelRequest' || typeAction === 'outGroup') {
      response = await deleteMemberGroupApi(group.id);
    } else if (typeAction === 'accept') {
      response = await responseRequestListAccountGroupApi(group.id, {
        type: 'approved'
      });
    } else if (typeAction === 'deleteAccept') {
      response = await responseRequestListAccountGroupApi(group.id, {
        type: 'rejected'
      });
    } else if (typeAction === 'request') {
      response = await addMemberGroupApi(group.id, data);
    }

    if (response.status === 200) {
      setGroupRelationShip(response.data);
      let index = listGroups.findIndex((el: any) => el.id === group.id);
      setListGroups(prev => ({
        ...prev,
        meta: { total: prev.meta.total - 1 },
        data: [...prev.data.slice(0, index).concat(prev.data.slice(index + 1))]
      }));
    }
  };

  return (
    <>
      <Card
        sx={
          styleCard
            ? styleCard
            : styleCustom
            ? {
                height: styleCustom.card,
                maxHeight: type === 'friend_group' ? '425px' : '400px'
              }
            : {}
        }
        classes={{ root: classes.rootCard }}
      >
        <CardActionArea
          onClick={() => history.push(`/group/${group.username ?? group.id}`)}
        >
          <CardMedia
            component="img"
            height={styleCustom ? styleCustom.image : '180'}
            image={group?.banner?.preview_url ?? groupDefault}
            alt="green iguana"
            className={classes.wrapImg}
          />
          <CardContent
            sx={{
              [theme.breakpoints.up('lg')]: {
                minHeight: '130px'
              },
              padding: '16px 16px 0px 16px'
            }}
          >
            <Tooltip title={group?.title}>
              <Typography
                style={{
                  fontSize: 20,
                  fontWeight: 500,
                  wordBreak: 'break-all'
                }}
              >
                <span className={classes.lineClamp}>{group?.title}</span>
              </Typography>
            </Tooltip>
            <Typography style={{ fontSize: 15, color: '#65676b' }}>
              {group?.member_count} thành viên . {group.average_status} bài
              viết/năm
            </Typography>
            <Typography style={{ fontSize: 15, color: '#65676b' }}>
              Hoạt động gần nhất: {handleTimeShow(group.last_status_at)}
            </Typography>
          </CardContent>
        </CardActionArea>
        <CardActions
          sx={
            typeItem === 'request-group'
              ? { justifyContent: 'space-between' }
              : {}
          }
        >
          {typeItem === 'request-group' ? (
            <>
              {type === 'response' && groupRelationShip.member && (
                <ButtonInherit
                  action={() => setOpenOut(true)}
                  label={'Rời khỏi nhóm'}
                  color={buttonColor.backgroundColor}
                />
              )}
              {type === 'inviteAdmin' && groupRelationShip && (
                <>
                  <ButtonInherit
                    action={() => handleAction('accept')}
                    label={'Chấp nhận'}
                    color={buttonColor.backgroundColor}
                    style={{ width: '150px' }}
                  />
                  <ButtonInherit
                    action={() => handleAction('deleteAccept')}
                    label={'Từ chối'}
                    style={{ width: '150px' }}
                  />
                </>
              )}
              {type === 'response' ? (
                <>
                  <ButtonInherit
                    action={() => handleAction('accept')}
                    label={'Chấp nhận'}
                    style={{ width: '150px' }}
                    color={buttonColor.backgroundColor}
                  />
                  <ButtonInherit
                    action={() => handleAction('deleteAccept')}
                    label={'Từ chối'}
                    style={{ width: '150px' }}
                  />
                </>
              ) : null}

              {(type === 'request' && !Object.keys(groupRelationShip).length) ||
              groupRelationShip.requested ? (
                <ButtonInherit
                  action={() => handleAction('cancelRequest')}
                  label={'Hủy yêu cầu'}
                />
              ) : null}

              {type === 'request' &&
              Object.keys(groupRelationShip).length &&
              !groupRelationShip?.requested &&
              !groupRelationShip.member ? (
                <ButtonInherit
                  color={buttonColor.backgroundColor}
                  action={() => handleAction('request')}
                  label={'Yêu cầu tham gia'}
                />
              ) : null}
            </>
          ) : (
            <ButtonInherit
              style={{ marginRight: 0, width: '100%' }}
              action={() => handleAddMember(group?.id)}
              icon={null}
              label={
                isMember === -1
                  ? 'Tham gia nhóm'
                  : isMember === 0
                  ? 'Đã gửi yêu cầu'
                  : 'Đã tham gia'
              }
            />
          )}
        </CardActions>
      </Card>

      {openQuestion && (
        <DialogQuestionGroup
          open={openQuestion}
          group={group}
          handleClose={() => setOpenQuestion(false)}
          action={data => handleAction('request', data)}
        />
      )}

      {openOut && (
        <DialogConfirmation
          title="Rời khỏi nhóm"
          text="Bạn chắc chắn muốn rời khỏi nhóm? Hành động này sẽ không được hoàn tác"
          open={openOut}
          handleClose={() => setOpenOut(false)}
          action={() => handleAction('outGroup')}
        />
      )}
    </>
  );
};

export default GroupListItem;
