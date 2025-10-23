import {
  Box,
  Card,
  InputAdornment,
  List,
  Skeleton,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import _ from 'lodash';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createInviteFollowsPage } from 'src/apis/socialPages.api';
import { searchFriendUser } from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import ListButton from 'src/components/List/ListButton';
import { boxShadow } from 'src/constants/styles';
import { notiSharePost } from 'src/store/action/socialPostAction';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      cardRoot: {
        margin: '20px 0px',
        borderRadius: '10px !important',
        padding: 20,
        ...boxShadow,
        border: '0px !important',
        width: '100%'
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

interface Props {
  pageId: string;
  pageInfo: any;
}

function QuickInviteLikePage(props: Props) {
  const { pageId, pageInfo } = props;
  const classes = useStyles();
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [keyword, setKeyword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState<any>(true);
  const [listUserSearch, setListUserSearch] = React.useState<any>([]);
  const [openDialogInvite, setOpenDialogInvite] = React.useState<any>(false);
  const dispatch: any = useDispatch();

  const handleSearchUser = React.useCallback(
    _.debounce(async (keyword: any) => {
      let response: any = await searchFriendUser(
        meInfo?.id,
        keyword === ''
          ? {
              limit: 5,
              excluded_page: pageId
            }
          : { keyword: keyword, excluded_page: pageId, limit: 5 }
      );
      if (response.status === 200) {
        let newDataSearch: any =
          response.data?.data?.map((el: any) => ({
            id: el.id,
            title: el.display_name ? el.display_name : el.username,
            avatar_icon: el?.avatar_media
              ? el?.avatar_media?.show_url ?? el?.avatar_media?.url
              : meInfo?.avatar_static,
            button: {
              label: 'Mời',
              style: { width: '50px', minWidth: '50px ' }
            },
            styleAvatar: { height: 40, width: 40 },
            styleImgAvatar: { height: 39, width: 39 }
          })) || [];
        setIsLoading(false);
        setListUserSearch(newDataSearch);
      }
    }, 500),
    [pageId]
  );

  const handleInviteLikePage = async (id: any) => {
    try {
      let response = await createInviteFollowsPage(pageId, {
        target_account_ids: [id],
        invitation_type: 'like'
      });
      if (response.status === 200) {
        let newListUserSearch: any = listUserSearch;
        setListUserSearch(newListUserSearch.filter((el: any) => el.id !== id));
        dispatch(
          notiSharePost({
            code: 200,
            msg: 'Đã mời thành công'
          })
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (pageId) {
      handleSearchUser(keyword);
    }
  }, [keyword, pageId]);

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
              <b>Mời bạn bè thích Trang</b>
            </Typography>
            <Typography className={classes.typography} style={{ fontSize: 14 }}>
              Nếu bạn bè của bạn thích Trang và chia sẻ bài viết thì có thể
              nhiều người sẽ nhìn thấy bài viết của bạn trên Bảng tin hơn. Lời
              mời sẽ được gửi từ{' '}
              <b>
                {meInfo.display_name ? meInfo.display_name : meInfo.username}
              </b>
              .
            </Typography>
          </div>
          <List className={classes.listRoot}>
            <TextField
              fullWidth
              size="small"
              value={keyword}
              onChange={(event: any) => {
                setKeyword(event.target.value);
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <i
                      style={{
                        fontSize: 14,
                        fontWeight: 500
                      }}
                      className="fa-light fa-magnifying-glass"
                      aria-hidden="true"
                    ></i>
                  </InputAdornment>
                ),
                sx: {
                  '&::placeholder': {
                    color: 'green'
                  }
                },
                disableUnderline: true
              }}
              InputLabelProps={{
                style: { fontSize: '19px' }
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderRadius: '20px',
                    maxHeight: '40px'
                  }
                },
                backgroundColor: 'background.default',
                borderRadius: '20px',
                maxHeight: '35px'
              }}
              placeholder={'Tìm kiếm bạn bè...'}
              inputProps={{
                classes: {
                  input: {
                    '&::placeholder': {
                      color: 'blue'
                    }
                  }
                }
              }}
            />
            <ListButton
              item={listUserSearch.map((el: any) => ({
                ...el,
                button: {
                  ...el.button,
                  action: () => handleInviteLikePage(el.id)
                }
              }))}
              typeAction={'action'}
            />
            <ButtonInherit
              fullWidth={true}
              style={{ fontSize: 14 }}
              label="Xem tất cả bạn bè"
              action={() => {
                setOpenDialogInvite(true);
              }}
            />
          </List>
        </Card>
      )}

      <DialogInvite
        open={openDialogInvite}
        setOpen={setOpenDialogInvite}
        pageInfo={pageInfo}
      />
    </>
  );
}

export default QuickInviteLikePage;
