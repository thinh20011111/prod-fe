import React, { useEffect } from 'react';
import { makeStyles, createStyles } from '@mui/styles';
import { Card, Theme, List, Typography, Box, Skeleton } from '@mui/material';
import { boxShadow } from 'src/constants/styles';
import ListButton from 'src/components/List/ListButton';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { addMemberGroupApi, getListGroupApi } from 'src/apis/socialGroup';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import DialogUpdatePage from 'src/components/Dialog/DialogUpdatePage';
import ImageBannerGroup from 'src/assets/images/group_cover.png';
import user_banner from 'src/assets/images/user_banner.png';
import { useHistory } from 'react-router-dom';
import { useDispatch } from 'react-redux';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      cardRoot: {
        margin: '20px 0px',
        borderRadius: '10px !important',
        padding: 20,
        ...boxShadow,
        border: '0px !important'
      },
      listRoot: { width: '100%' },
      typography: {
        margin: 10,
        marginBottom: 0,
        fontWeight: 'bold'
      }
    }),
  { index: 1 }
);

function SuggestGroupPage(props: any) {
  const { pageInfo } = props;
  const classes = useStyles();
  const [listUserSearch, setListUserSearch] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState<any>(true);
  const [openDialogConfirmJoinGroup, setOpenDialogConfirmJoinGroup] =
    React.useState<any>(false);
  const [groupJoined, setGroupJoined] = React.useState<any>(null);
  const [openDialogAllGroup, setOpenDialogAllGroup] =
    React.useState<any>(false);

  const dispatch = useDispatch();
  const history = useHistory();
  const fetchGroup = async (params, setStateFunction) => {
    let response = await getListGroupApi(params);
    if (response.status === 200) {
      setIsLoading(false);
      setStateFunction(
        response?.data?.data.map((el: any) => ({
          id: el.id,
          title: el.title,
          expandInfo: `${el.member_count} thành viên • ${el.average_status} bài viết/tháng`,
          avatar_icon: el?.banner
            ? el?.banner?.preview_url ?? el?.banner?.show_url
            : user_banner,
          button: {
            label: 'Truy cập',
            style: { width: '90px' },
            inherit: true,
            action: () => {
              setGroupJoined(el.id);
              setOpenDialogConfirmJoinGroup(true);
            }
          },
          styleAvatar: { height: '40px', width: '40px' },
          styleImgAvatar: {
            height: '46px',
            width: '46px',
            borderRadius: '5px'
          },
          styleButton: { padding: 0 },
          styleParentListButton: { width: '200px' },
          redirectAction: () => history.push(`/group/${el.id}`)
        }))
      );
    }
  };
  useEffect(() => {
    fetchGroup({ tab: 'featured', limit: 10 }, setListUserSearch);
  }, []);

  const handleJoinGroup = async () => {
    let response = await addMemberGroupApi(groupJoined, null);
    if (response.status === 200) {
      handleClose();
    } else {
      handleClose();
    }
  };
  const handleClose = () => {
    setOpenDialogConfirmJoinGroup(false);
    setOpenDialogAllGroup(false);
    setGroupJoined(null);
  };

  return (
    <>
      {isLoading ? (
        <Card
          className={classes.cardRoot}
          variant="outlined"
          sx={{ backgroundColor: 'background.primary' }}
        >
          <Box>
            <Skeleton variant="text" sx={{ width: '100px', height: '35px' }} />
            <Skeleton variant="text" sx={{ width: '100%', height: '25px' }} />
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
                <Box>
                  <Skeleton
                    variant="text"
                    sx={{ width: '300px', height: '25px' }}
                  />
                  <Skeleton
                    variant="text"
                    sx={{ width: '210px', height: '25px' }}
                  />
                </Box>
              </Box>
            ))}
          </Box>
        </Card>
      ) : (
        <Card
          className={classes.cardRoot}
          variant="outlined"
          sx={{ backgroundColor: 'background.primary' }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <Typography className={classes.typography} style={{ fontSize: 19 }}>
              <b>Nhóm gợi ý cho Trang của bạn</b>
            </Typography>
            <Typography className={classes.typography} style={{ fontSize: 14 }}>
              Tìm nhóm có Trang như bạn và những người có thể quan tâm đến{' '}
              <b>{pageInfo.title}</b>.
            </Typography>
          </div>
          <List className={classes.listRoot}>
            <ListButton
              item={listUserSearch.filter(
                (el: any, index: any) => index < 3 && el
              )}
              styleTitle={{ wordBreak: 'break-word' }}
              styleBg={{ marginBottom: '10px' }}
            />
            <ButtonInherit
              fullWidth={true}
              label="Xem tất cả"
              style={{ fontSize: 14 }}
              action={() => {
                setOpenDialogAllGroup(true);
              }}
              typeAction={'action'}
            />
          </List>
        </Card>
      )}

      <DialogConfirm
        title="Tham gia nhóm"
        text="Bạn có chắc chắn muốn tham gia nhóm này không?"
        open={openDialogConfirmJoinGroup}
        handleClose={handleClose}
        action={handleJoinGroup}
        labelButton="Tham gia nhóm"
      />
      <DialogUpdatePage
        open={openDialogAllGroup}
        handleClose={handleClose}
        title="Nhóm gợi ý cho trang của bạn"
        optionUpdate={listUserSearch.map((el: any) => ({
          ...el,
          field_type: 'listButton'
        }))}
      />
    </>
  );
}

export default SuggestGroupPage;
