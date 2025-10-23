import { Box, Divider, Theme, Typography } from '@mui/material';
import LinearProgress, {
  LinearProgressProps
} from '@mui/material/LinearProgress';
import { createStyles, makeStyles } from '@mui/styles';
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchFriendUser } from 'src/apis/socialUser';
import AvatarBanner from 'src/components/Dialog/DialogEditProfile/AvatarBanner';
import DialogLayoutProfile from 'src/components/Dialog/DialogEditProfile/DialogLayoutProfile';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import ListButton from 'src/components/List/ListButton';
import { NUMBER_YOU_NEED_TO_INVITE } from 'src/constants/pageType';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { getPageDetailReq } from 'src/store/action/socialPageAction';
import DialogUpdateInfoPage from '../../Intro/DialogUpdatePage';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      cardRoot: {
        margin: '20px 0px 0px 0px',
        borderRadius: '10px !important',
        padding: '20px 10px 0px 10px',
        ...boxShadow,
        border: '0px !important'
      },
      typography: {
        margin: 10,
        marginBottom: 0,
        fontWeight: 'bold'
      }
    }),
  { index: 1 }
);

function LinearProgressWithLabel(
  props: LinearProgressProps & { value: number } & { total: number } & {
    completed: number;
  }
) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'start',
        padding: '0px 5px'
      }}
    >
      <Box sx={{ margin: '8px 0px' }}>
        <Typography variant="caption">
          <b>Đã hoàn tất được {`${props.completed}/${props.total}`}</b>
        </Typography>
      </Box>
      <Box sx={{ width: '100%', mr: 1 }}>
        <LinearProgress
          sx={{
            borderRadius: '15px',
            height: '10px',
            backgroundColor: '#aba2ff',
            '& .MuiLinearProgress-bar': {
              backgroundColor: buttonColor.backgroundColor
            }
          }}
          variant="determinate"
          {...props}
        />
      </Box>
    </Box>
  );
}

interface PropsType {
  pageInfo?: any;
  progress: number;
  setProgress: Dispatch<SetStateAction<number>>;
}

function QuickSetupPage(props: PropsType) {
  const { pageInfo, progress, setProgress } = props;

  const dispatch = useDispatch();
  const classes = useStyles();
  const meInfo = useSelector((state: any) => state?.meReducer.info);

  const [total, setTotal] = useState(0);
  const [remaining, setRemaining] = useState({
    identityPageRemaining: 0,
    infoPageRemaining: 0,
    introductionPageRemaining: 0
  });

  const [typeUpdateImage, setTypeUpdateImage] = useState<string>('');
  const [openAvatarEdit, setOpenAvatarEdit] = useState(false);
  const [openDialogInvite, setOpenDialogInvite] = useState(false);
  const [keyTabAvatar, setKeyTabAvatar] = React.useState('');
  const [files, setFiles] = React.useState<any>([]);

  const [openDialogUpdate, setOpenDialogUpdate] = useState<any>(false);
  const [infoUpdate, setInfoUpdate] = useState<any>([
    {
      key: null,
      title: null
    }
  ]);
  const [countInviteLikePage, setCountInviteLikePage] = useState<any>(0);

  let listStepSetup = [
    {
      parent: [
        {
          id: 'identity_page',
          titleTop: `Còn ${remaining.identityPageRemaining} bước`,
          title: 'Thiết lập danh tính của Trang',
          accordion: true,
          styleTitle: { fontWeight: 500, fontSize: 17 }
        }
      ],
      children: [
        {
          id: 'avatar_media',
          title: 'Thêm ảnh đại diện',
          styleTitle: { fontWeight: 500, fontSize: 15 },
          expandInfo: pageInfo?.avatar_media?.id
            ? 'Đã hoàn tất'
            : 'Nhờ thông tin này, mọi người sẽ dễ dàng nhận ra Trang của bạn. Hãy sử dụng logo hoặc hình ảnh thể hiện đúng nhất về Trang.',
          expandInfoStyle: { margin: 0 },
          stackButton: !pageInfo?.avatar_media?.id && [
            {
              label: 'Thêm ảnh đại diện',
              fullWidth: true,
              action: () => {
                setTypeUpdateImage('avatar');
                setOpenAvatarEdit(true);
              }
            }
            // expandButton
          ],
          icon: pageInfo?.avatar_media?.id && (
            <i
              className="fa-solid fa-circle-check"
              style={{ color: buttonColor.backgroundColor, fontSize: 35 }}
            ></i>
          ),
          divider: true
        },
        {
          id: 'description',
          title: 'Thêm mô tả',
          styleTitle: { fontWeight: 500, fontSize: 15 },
          expandInfo:
            'Chia sẻ ngắn gọn về những gì bạn làm hoặc mục đích của Trang.',
          expandInfoStyle: { margin: 0 },
          stackButton: !pageInfo?.description && [
            {
              label: 'Thêm mô tả',
              action: () => {
                handleOpenDialogUpdate({
                  key: 'description',
                  title: 'Mô tả'
                });
              }
            }
            // expandButton
          ],
          icon: pageInfo?.description && (
            <i
              className="fa-solid fa-circle-check"
              style={{ color: buttonColor.backgroundColor, fontSize: 35 }}
            ></i>
          ),
          divider: true
        },
        {
          id: 'create_name',
          title: 'Tạo tên Trang',
          styleTitle: { fontWeight: 500, fontSize: 15 },
          expandInfo: 'Đã hoàn tất',
          expandInfoStyle: { margin: 0 },
          icon: (
            <i
              className="fa-solid fa-circle-check"
              style={{ color: buttonColor.backgroundColor, fontSize: 35 }}
            ></i>
          ),
          divider: true
        },
        {
          id: 'categories',
          title: 'Chọn hạng mục',
          styleTitle: { fontWeight: 500 },
          expandInfo:
            pageInfo?.page_categories?.length > 0 ? 'Đã hoàn tất' : '',
          expandInfoStyle: { margin: 0 },
          stackButton: !pageInfo?.page_categories?.length && [
            {
              label: 'Thêm hạng mục',
              action: () => {
                handleOpenDialogUpdate({
                  key: 'page_category_ids',
                  title: 'Chọn hạng mục'
                });
              }
            }
          ],
          icon: pageInfo?.page_categories?.length > 0 && (
            <i
              className="fa-solid fa-circle-check"
              style={{ color: buttonColor.backgroundColor, fontSize: 35 }}
            ></i>
          ),
          divider: true
        },
        {
          id: 'banner',
          title: 'Thêm ảnh bìa',
          styleTitle: { fontWeight: 500, fontSize: 15 },
          expandInfo: 'Thiết lập danh tính của trang',
          expandInfoStyle: { margin: 0 },
          stackButton: !pageInfo?.banner?.id && [
            {
              label: 'Thêm ảnh bìa',
              action: () => {
                setTypeUpdateImage('banner');
                setOpenAvatarEdit(true);
              }
            }
            // expandButton
          ],
          icon: pageInfo?.banner?.id && (
            <i
              className="fa-solid fa-circle-check"
              style={{ color: buttonColor.backgroundColor, fontSize: 35 }}
            ></i>
          )
        }
      ]
    },
    {
      parent: [
        {
          id: 'info_page',
          titleTop: `Còn ${remaining.infoPageRemaining} bước`,
          title: 'Cung cấp thông tin và tùy chọn',
          accordion: true,
          styleTitle: { fontWeight: 500, fontSize: 17 }
        }
      ],
      children: [
        {
          id: 'website',
          title: 'Trang web',
          styleTitle: { fontWeight: 500, fontSize: 15 },
          expandInfo: 'Doanh nghiệp của bạn đã có trang web chưa?',
          expandInfoStyle: { margin: 0 },
          stackButton: !pageInfo?.website && [
            {
              label: 'Thêm trang web',
              action: () =>
                handleOpenDialogUpdate({
                  key: 'website',
                  title: 'Trang web'
                })
            }
            // expandButton
          ],
          icon: pageInfo?.website && (
            <i
              className="fa-solid fa-circle-check"
              style={{ color: buttonColor.backgroundColor, fontSize: 35 }}
            ></i>
          ),
          divider: true
        },
        {
          id: 'phone_number',
          title: 'Số điện thoại',
          styleTitle: { fontWeight: 500, fontSize: 15 },
          expandInfo: 'Bạn có muốn được liên hệ qua điện thoại không?',
          expandInfoStyle: { margin: 0 },
          stackButton: !pageInfo?.phone_number && [
            {
              label: 'Thêm số điện thoại',
              action: () =>
                handleOpenDialogUpdate({
                  key: 'phone_number',
                  title: 'Số điện thoại'
                })
            }
            // expandButton
          ],
          icon: pageInfo?.phone_number && (
            <i
              className="fa-solid fa-circle-check"
              style={{ color: buttonColor.backgroundColor, fontSize: 35 }}
            ></i>
          )
        }
      ]
    },
    {
      parent: [
        {
          id: 'introduction_page',
          titleTop: `Còn ${remaining.introductionPageRemaining} bước`,
          title: 'Giới thiệu trang',
          accordion: true,
          styleTitle: { fontWeight: 500, fontSize: 17 }
        }
      ],
      children: [
        {
          id: 'avatar',
          title: 'Mời 10 người bạn trở lên',
          styleTitle: { fontWeight: 500, fontSize: 15 },
          expandInfo:
            'Khi bạn bè thích Trang và tương tác với bài viết, bạn có thể tiếp cận được những người mới.',
          expandInfoStyle: { margin: 0 },
          stackButton: countInviteLikePage <= NUMBER_YOU_NEED_TO_INVITE && [
            {
              label: 'Mời bạn bè',
              fullWidth: true,
              action: () => setOpenDialogInvite(true)
            }
            // expandButton
          ],
          icon: countInviteLikePage > NUMBER_YOU_NEED_TO_INVITE && (
            <i
              className="fa-solid fa-circle-check"
              style={{ color: buttonColor.backgroundColor, fontSize: 35 }}
            ></i>
          ),
          divider: true
        },
        {
          id: 'create_name',
          title: 'Chào mừng mọi người đến với Trang bạn',
          styleTitle: { fontWeight: 500, fontSize: 15 },
          expandInfo: 'Đã hoàn tất',
          expandInfoStyle: { margin: 0 },
          icon: (
            <i
              className="fa-solid fa-circle-check"
              style={{ color: buttonColor.backgroundColor, fontSize: 35 }}
            ></i>
          )
        }
      ]
    }
  ];

  const getListInvitedUser = async () => {
    let response: any = await searchFriendUser(meInfo?.id, {
      included_invitation_follow_page: pageInfo.id
    });
    if (response.status === 200) {
      setCountInviteLikePage(response.data?.data?.length);
    }
  };

  const handleClose = () => {
    setOpenDialogUpdate(false);
    dispatch(getPageDetailReq(pageInfo.id));
  };

  const handleOpenDialogUpdate = (field: any) => {
    setInfoUpdate([{ key: field.key, title: field.title }]);
    setOpenDialogUpdate(true);
  };

  const calculateProgress = () => {
    const identityPageRemaining = [
      pageInfo.avatar_media?.id,
      pageInfo.description,
      'create_name',
      pageInfo.page_categories?.length,
      pageInfo.banner?.id
    ].filter(el => !el).length;

    const infoPageRemaining = [pageInfo.website, pageInfo.phone_number].filter(
      el => !el
    ).length;

    const introductionPageRemaining =
      countInviteLikePage > NUMBER_YOU_NEED_TO_INVITE ? 0 : 1;

    const progress =
      9 - introductionPageRemaining - infoPageRemaining - identityPageRemaining;

    setProgress(progress);
    setRemaining({
      identityPageRemaining,
      infoPageRemaining,
      introductionPageRemaining
    });
  };

  const updateTotal = () => {
    const newTotal = listStepSetup.map(el => el.children).flat().length;
    setTotal(newTotal);
  };

  useEffect(() => {
    if (pageInfo?.id && meInfo?.id) {
      calculateProgress();
      getListInvitedUser();
      updateTotal();
    }
  }, [
    JSON.stringify(pageInfo),
    JSON.stringify(meInfo),
    openDialogInvite,
    countInviteLikePage
  ]);

  return (
    <Box
      className={classes.cardRoot}
      sx={{ backgroundColor: 'background.primary' }}
    >
      <Typography className={classes.typography} style={{ fontSize: 19 }}>
        <b>Thiết lập Trang để gặt hái thành công</b>
      </Typography>
      <Typography
        className={classes.typography}
        variant="body1"
        sx={{ padding: '5px', fontSize: 14 }}
      >
        Hãy hoàn tất bước thiết lập Trang để mọi người trên EMSO biết doanh
        nghiệp của bạn đáng tin cậy.
      </Typography>

      <LinearProgressWithLabel
        value={(progress / total) * 100}
        completed={progress}
        total={total}
      />
      <Divider sx={{ margin: '16px 5px 0px' }} />
      {listStepSetup.map((el: any, index: any) => (
        <ListButton
          item={el.parent}
          itemChildren={el.children}
          styleChildren={{ margin: '0px -5px' }}
          noButtonChildren={true}
          styleTitle={{ marginLeft: 0 }}
          expandInfoStyle={{ margin: '0px' }}
          dividerBottomAccordion={true}
          dividerBottomList={index === listStepSetup?.length - 1 ? false : true}
          typeAction={'action'}
        />
      ))}

      <DialogInvite
        open={openDialogInvite}
        setOpen={setOpenDialogInvite}
        pageInfo={pageInfo}
      />

      <DialogUpdateInfoPage
        pageInfo={pageInfo}
        open={openDialogUpdate}
        handleClose={handleClose}
        title="Chỉnh sửa thông tin trang"
        infoUpdate={infoUpdate}
      />

      {openAvatarEdit && (
        <DialogLayoutProfile
          open={openAvatarEdit}
          handleClose={() => {
            setOpenAvatarEdit(false);
            setKeyTabAvatar('');
            setFiles([]);
          }}
          title={
            typeUpdateImage === 'avatar'
              ? 'Cập nhật ảnh đại diện'
              : 'Cập nhật ảnh bìa'
          }
          keyTab={keyTabAvatar}
          files={files}
          type={typeUpdateImage}
          children={
            <AvatarBanner
              type={typeUpdateImage}
              typeForm="page"
              setKeyTabAvatar={setKeyTabAvatar}
              files={files}
              setFiles={setFiles}
            />
          }
        />
      )}
    </Box>
  );
}

export default QuickSetupPage;
