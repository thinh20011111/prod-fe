import React, { useEffect, useState } from 'react';
import { Theme, Typography, Box, Alert } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { boxShadowCardEdit, buttonColor } from 'src/constants/styles';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { useDispatch } from 'react-redux';
import ListButton from 'src/components/List/ListButton';
import { useHistory } from 'react-router-dom';
import Location from 'src/components/SocialFieldUpdate/location';
import Carousel from 'src/components/Carousel';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { likeFollowPage } from 'src/apis/socialPages.api';
import StickyBox from 'react-sticky-box';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import { recruitUpdatePage } from 'src/store/action/socialRecruitAction';
import { convertStrings } from 'src/common/convertStrings';
import ItemDetailRecruitIntro from './ItemDetailRecruitIntro';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: 20,
    padding: '10px 10px 0px 10px'
  },
  wrapHeader: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: '10px 10px 0px 10px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    margin: 30,
    ...boxShadowCardEdit
  },
  avatar: {
    width: '168px !important',
    height: '168px !important',
    margin: '0px 20px',
    border: '5px solid #fff',
    cursor: 'pointer',
    backgroundColor: '#bdbdbd'
  },
  cardContent: {
    backgroundColor: 'transparent',
    display: 'flex',
    flexDirection: 'column'

    // backgroundImage: 'linear-gradient(to bottom, #232526, #414345)'
  },
  headerProfileDetail: {
    // '& > div': {
    //   overflow: 'inherit'
    // },
    display: 'flex',
    alignItems: 'flex-end'
  },
  media: {
    maxWidth: '100%',
    height: 450,
    width: '100%',
    borderRadius: 10,
    marginTop: '450px'
  },
  textName: {
    fontWeight: 'bold !important'
  },
  textAction: {
    color: '#65676b',
    fontFamily: 'inherit',
    fontWeight: 600
  },
  cardRoot: {
    margin: '8px 15px 15px 15px',
    borderRadius: '10px !important',
    border: '0px !important',
    width: '100%'
  },
  typography: {
    padding: '8px 12px 6px',
    fontWeight: 'bold'
  },
  message_sender_bottom: {
    width: '100%'
    // display: 'flex',
    // justifyContent: 'center'
  },
  message_sender_top: {
    display: 'flex',
    borderBottom: '1px solid #eff2f5',
    padding: '15px',
    alignItems: 'center'
  },
  message_sender: {
    backgroundColor: 'white',
    marginTop: '20px',
    boxShadow: ' 0px 5px 7px -7px rgba(0, 0, 0, 0.75)',
    width: '100%',
    borderRadius: '10px'
  },
  buttonCreatePost: {
    width: '100%',
    borderRadius: 20,
    backgroundColor: '#f1f2f5',
    padding: 10,
    marginLeft: 10
  },
  text: {
    fontSize: 14,
    fontWeight: 600,
    marginLeft: 5,
    color: '#65676b',
    textTransform: 'none'
  },
  wrapButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
}));

const RecruitDetailAbout = (props: any) => {
  const dispatch = useDispatch();
  const classes = useStyles();
  const {
    recruitInfo,
    renderAddInfoRecruit,
    renderInforCommon,
    listGroup,
    setOpenDialogShareToGroup,
    setShareTo
  } = props;
  const history = useHistory();
  const isButtonResolution = useMatchMedia('(min-width:1247px)', true);
  const [listHostRecruit, setListHostRecruit] = useState<any>([]);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);

  const renderGroupSuggest = () => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          borderRadius: '10px',
          margin: '6px',
          padding: '0px 8px 8px 8px',
          width: '100%'
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography className={classes.typography} variant="h6">
            <b>Chia sẻ với nhóm</b>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: buttonColor.backgroundColor,
              cursor: 'pointer',
              '&:hover': {
                textDecoration: 'underline'
              }
            }}
            onClick={() => {
              setShareTo('group');
              setOpenDialogShareToGroup(true);
            }}
          >
            Xem tất cả
          </Typography>
        </div>
        <div style={{ padding: '0px 6px' }}>
          <ListButton
            item={listGroup.filter((el: any, index: any) => index < 3 && el)}
            styleTitle={{
              display: '-webkit-box',
              wordBreak: 'break-word',
              WebkitLineClamp: 1
            }}
            styleBg={{ margin: '4px 0' }}
            typeAction={'action'}
          />
        </div>
      </Box>
    );
  };

  const renderItem = (item: any, index: any) => {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexDirection: 'column',
          padding: '18px',
          width: '100%',
          height: '100%',
          margin: '8px 0px 0px 0px',
          border: 'solid 1px #e1e1e1',
          // boxShadow: '1px 1px 1px 1px #e8e8e8',
          borderRadius: '8px'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
            cursor: 'pointer'
          }}
          onClick={() => {
            item?.page
              ? history.push(`/recruit/host?pageId=${item?.page?.id}`)
              : history.push(`/recruit/host?userId=${item?.account?.id}`);
          }}
        >
          <AvatarSocial
            type="feed"
            style={{
              width: '168px',
              height: '168px',
              margin: '0px 10px',
              cursor: 'pointer'
            }}
            avatarObj={
              item?.page_owner?.avatar_media ?? item?.account?.avatar_media
            }
          />

          <Typography
            sx={{ fontWeight: '600', fontSize: 17, margin: '8px 0px' }}
            align="center"
          >
            {item?.page_owner
              ? item?.page_owner?.title
              : item?.account?.display_name}
          </Typography>
        </div>
        <div
          style={{
            paddingTop: '14px',
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
            borderTop: 'solid 1px #d3d1d1'
          }}
        >
          <ButtonInherit
            icon={
              item?.page_owner ? (
                <i className="fa-light fa-thumbs-up"></i>
              ) : (
                <i className="fa-light fa-square-user"></i>
              )
            }
            label={
              item?.page_owner?.page_relationship?.like
                ? 'Bỏ thích'
                : item?.page_owner?.page_relationship?.like === false
                ? 'Thích'
                : 'Xem'
            }
            fullWidth={true}
            action={() => {
              item?.page_owner?.id
                ? item?.page_owner?.page_relationship?.like
                  ? handleLikePage(item.page_owner.id, 'unlikes')
                  : handleLikePage(item.page_owner.id, 'likes')
                : history.push(
                    `/user/${
                      item?.account?.username
                        ? item.account.username
                        : item?.account?.id
                    }`
                  );
            }}
          />
        </div>
      </div>
    );
  };

  const renderHostRecruit = () => {
    return (
      <Carousel
        title="Thông tin nhà tuyển dụng"
        component={renderItem}
        data={listHostRecruit}
        hiddenAction={true}
        styleRoot={{
          maxHeight: '380px',
          minHeight: '200px',
          height: 'calc(30vh + 155px)',
          overflowY: 'hidden',
          paddingRight: '10px',
          justifyContent: 'center'
        }}
        styleTitle={{ fontSize: 20, marginBottom: '-12px' }}
        itemComponentStyle={{
          height: '100%'
        }}
      />
    );
  };

  const renderGuest = () => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          margin: '6px',
          borderRadius: '10px',
          padding: '0px 8px 8px 8px',
          width: '100%'
        }}
      >
        <div
          style={{
            width: '100%',
            // display: 'flex',
            // justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography className={classes.typography} variant="h6">
            <b>Địa điểm</b>
          </Typography>
          {recruitInfo?.location ? (
            <div
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                padding: '20px',
                border: '1px solid #ced4da',
                borderRadius: '8px',
                // margin: '16px',
                flexDirection: 'column'
              }}
            >
              <Location
                IsShowButtonClickMyLocation={false}
                draggable={false}
                locationSelected={{
                  lat: recruitInfo?.location?.lat,
                  lng: recruitInfo?.location?.lng
                }}
              />
            </div>
          ) : null}

          {recruitInfo.district &&
          recruitInfo.province &&
          recruitInfo.address &&
          recruitInfo.address !== 'null' ? (
            <Typography sx={{ fontSize: 15, padding: '8px' }}>
              {`${recruitInfo.address}, ${recruitInfo.district?.district_name}, ${recruitInfo.province?.province_name}`}
            </Typography>
          ) : recruitInfo.district && recruitInfo.province ? (
            <Typography sx={{ fontSize: 15, padding: '8px' }}>
              {`${recruitInfo.district?.district_name}, ${recruitInfo.province?.province_name}`}
            </Typography>
          ) : recruitInfo.address && recruitInfo.address !== 'null' ? (
            <Typography sx={{ fontSize: 15, padding: '8px' }}>
              {`${recruitInfo.address}`}
            </Typography>
          ) : (
            ''
          )}
        </div>
      </Box>
    );
  };
  const handleLikePage = async (id: any, action: any) => {
    try {
      let response: any = await likeFollowPage(id, action);
      if (response?.status === 200 && recruitInfo?.id) {
        dispatch(recruitUpdatePage());
      }
    } catch (error) {}
  };

  const MainContentRecruit = () => {
    return (
      <>
        {recruitInfo?.recruit_relationships?.host_recruit &&
          recruitInfo?.report_violation && (
            <Alert
              severity="warning"
              sx={{
                borderRadius: '10px',
                padding: '12px',
                margin: '6px',
                width: '100%',
                '& .MuiAlert-icon': {
                  fontSize: 30
                }
              }}
            >
              Bài tuyển dụng của bạn bị khóa bởi vì:{' '}
              {recruitInfo?.report_violation?.note_admin}
            </Alert>
          )}
        {recruitInfo?.recruit_relationships?.host_recruit &&
          renderAddInfoRecruit &&
          isButtonResolution &&
          renderAddInfoRecruit()}
        <ItemDetailRecruitIntro
          title={'Vị trí ứng tuyển'}
          content={convertStrings(recruitInfo?.recruit_category?.text)}
        />
        <ItemDetailRecruitIntro
          title={'Mô tả doanh nghiệp'}
          content={convertStrings(recruitInfo?.company_description)}
        />
        <ItemDetailRecruitIntro
          title={'Mô tả công việc'}
          content={convertStrings(recruitInfo?.job_description)}
        />
        <ItemDetailRecruitIntro
          title={'Yêu cầu ứng viên'}
          content={convertStrings(recruitInfo?.requirement)}
        />
        <ItemDetailRecruitIntro
          title={'Quyền lợi'}
          content={convertStrings(recruitInfo?.benefits)}
        />
        {renderHostRecruit()}
      </>
    );
  };

  useEffect(() => {
    if (recruitInfo?.id) {
      setListHostRecruit([recruitInfo]);
    }
  }, [recruitInfo]);

  return (
    <div className={classes.root}>
      <div
        style={{
          width: '100%',
          padding: '22px 0px',
          display: 'flex',
          alignItems: 'start'
        }}
      >
        {!isButtonResolution ? (
          <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {MainContentRecruit()}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {recruitInfo?.district ||
              recruitInfo?.province ||
              recruitInfo?.location ||
              (recruitInfo.address && recruitInfo.address !== 'null')
                ? renderGuest()
                : null}
              {renderInforCommon()}
              {renderGroupSuggest()}
            </div>
          </div>
        ) : (
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <div
              style={{ display: 'flex', flexDirection: 'column', width: '60%' }}
            >
              {MainContentRecruit()}
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                width: '39%'
              }}
            >
              <div style={{ position: 'relative' }}>
                <StickyBox offsetTop={70} offsetBottom={20}>
                  {recruitInfo?.project_relationship?.host_project &&
                    renderAddInfoRecruit &&
                    renderAddInfoRecruit()}
                  {recruitInfo?.district ||
                  recruitInfo?.province ||
                  recruitInfo?.location ||
                  (recruitInfo.address && recruitInfo.address !== 'null')
                    ? renderGuest()
                    : null}
                  {renderInforCommon()}
                  {renderGroupSuggest()}
                </StickyBox>
              </div>
            </div>
          </div>
        )}
      </div>
      {openDialogInvite && recruitInfo?.id && (
        <DialogInvite
          open={openDialogInvite}
          setOpen={setOpenDialogInvite}
          title="Mời tham gia tuyển dụng"
          recruitId={recruitInfo?.id}
        />
      )}
    </div>
  );
};

export default RecruitDetailAbout;
