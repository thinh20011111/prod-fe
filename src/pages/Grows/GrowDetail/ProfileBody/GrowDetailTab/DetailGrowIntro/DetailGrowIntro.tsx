import {
  LinearProgress,
  Typography,
  linearProgressClasses,
  Box
} from '@mui/material';
import { makeStyles, styled } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import StickyBox from 'react-sticky-box';
import { getListHostGrow } from 'src/apis/socialGrow.api';
import { likeFollowPage } from 'src/apis/socialPages.api';
import { useMatchMedia } from 'src/common/useMatchMedia';
import NotiStatus from 'src/components/Alert/NotiStatus';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import Carousel from 'src/components/Carousel';
import DialogDocument from 'src/components/Dialog/DialogDocument';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import ListButton from 'src/components/List/ListButton';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import Location from 'src/components/SocialFieldUpdate/location';
import { buttonColor } from 'src/constants/styles';
import { handleNumber } from 'src/helpers/string';
import ItemDetailGrowIntro from './ItemDetailGrowIntro';
import { convertStrings } from 'src/common/convertStrings';
const BorderLinearProgress = styled(LinearProgress)(({}) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: '#ccc'
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: '#1a90ff'
  }
}));

const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  typography: {
    padding: '8px 12px 6px',
    fontWeight: 'bold'
  },
  wrapGuest: {
    backgroundColor: theme.palette.background.primary,
    borderRadius: '10px',
    margin: '6px',
    padding: '0px 8px 8px 8px',
    width: '100%'
  },
  wrapTitle: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  listGroup: {
    padding: '0px 6px'
  },
  title: {
    color: buttonColor.backgroundColor,
    cursor: 'pointer',
    '&:hover': {
      textDecoration: 'underline'
    }
  },
  wrapItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'column',
    padding: '18px',
    width: '100%',
    height: '100%',
    margin: '8px 0px 0px 0px',
    border: 'solid 1px #e1e1e1',
    borderRadius: '8px'
  },
  item: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
    cursor: 'pointer'
  },
  name: {
    fontWeight: '600 !important',
    fontSize: '17px !important',
    margin: '8px 0px !important'
  },
  wrapButtonHost: {
    paddingTop: '14px',
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    borderTop: 'solid 1px #d3d1d1'
  },
  titleInvest: {
    fontSize: '19px !important',
    fontWeight: '700 !important',
    padding: '8px 0px 6px 12px'
  },
  wrapLinear: {
    width: '100%',
    padding: '8px 0px 8px 12px'
  },
  wrapFlex: {
    display: 'flex'
  },
  wrapSpaceBetween: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between'
  },
  wrapInfo: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },
  wrapTextInfo: {
    fontSize: '19px !important',
    fontWeight: 'bold !important'
  },
  wrapSecondaryTextInfo: {
    color:
      theme.palette.mode === 'dark'
        ? '#919191 !important'
        : '#717171 !important',
    fontSize: '14px !important'
  },
  wrapListUser: {
    padding: '0px 6px'
  },
  rootComponent: {
    width: '100%',
    padding: '22px 0px',
    display: 'flex',
    alignItems: 'start'
  },
  wrapCol: {
    display: 'flex',
    flexDirection: 'column'
  },
  wrapRelative: {
    position: 'relative'
  }
}));

interface Props {
  growInfo?: any;
  renderAddInfoGrow?: any;
  listUserSuggest?: any;
  listGroup?: any;
  setOpenDialogShareToGroup?:
    | React.Dispatch<React.SetStateAction<boolean>>
    | any;
  setShareTo?: React.Dispatch<React.SetStateAction<any>> | any;
  renderIntroVideo?: any;
}

const GrowDetailAbout = (props: Props) => {
  const classes = useStyles();
  const {
    growInfo,
    renderAddInfoGrow,
    listUserSuggest,
    listGroup,
    setOpenDialogShareToGroup,
    setShareTo,
    renderIntroVideo
  } = props;
  const history = useHistory();
  const isButtonResolution = useMatchMedia('(min-width:1247px)', true);
  let timeNow: any = new Date();
  let timeEndGrow: any = new Date(growInfo.due_date);

  const [listHostGrow, setListHostGrow] = useState<any>([]);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);
  const [openDialogDocument, setOpenDialogDocument] = useState<any>(false);
  const [typeFile, setTypeFile] = useState<string>('');
  const renderButtonPitchdeck = () => {
    return (
      <ButtonCustom
        label="Xem bản trình bày"
        style={{
          width: '100%',
          height: '60px',
          margin: '6px',
          backgroundColor: buttonColor.backgroundColor,
          color: '#fff'
        }}
        solid
        action={() => {
          setOpenDialogDocument(true);
          setTypeFile('pitchdeck');
        }}
      />
    );
  };
  const renderButtonCommitment = () => {
    return (
      <ButtonCustom
        label="Xem biên bản cam kết"
        style={{
          width: '100%',
          height: '60px',
          margin: '6px',
          backgroundColor: buttonColor.backgroundColor,
          color: '#fff'
        }}
        solid
        action={() => {
          setOpenDialogDocument(true);
          setTypeFile('commitment_form');
        }}
      />
    );
  };
  const renderGroupSuggest = () => {
    return (
      <div className={classes.wrapGuest}>
        <div className={classes.wrapTitle}>
          <Typography className={classes.typography} variant="h6">
            <b>Chia sẻ với nhóm</b>
          </Typography>
          <Typography
            variant="body1"
            className={classes.title}
            onClick={() => {
              setShareTo('group');
              setOpenDialogShareToGroup(true);
            }}
          >
            Xem tất cả
          </Typography>
        </div>
        <div className={classes.listGroup}>
          <ListButton
            // type="shareGrow"
            item={listGroup.filter((el: any, index: any) => index < 3 && el)}
            styleHover={{
              '&:hover': {
                backgroundColor: 'transparent'
              },
              marginTop: '10px'
            }}
            styleTitle={{
              display: '-webkit-box',
              wordBreak: 'break-word',
              WebkitLineClamp: 1
            }}
            typeAction={'action'}
          />
        </div>
      </div>
    );
  };

  const renderItem = (item: any, index: any) => {
    return (
      <div className={classes.wrapItem}>
        <div
          className={classes.item}
          onClick={() => {
            history.push(
              item?.page_owner
                ? `/page/${item?.page_owner?.username ?? item?.page_owner?.id}`
                : `/user/${
                    item?.account?.username
                      ? item.account.username
                      : item?.account?.id
                  }`
            );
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
              item.page_owner
                ? item?.page_owner?.avatar_media
                : item?.account?.avatar_media
            }
          />

          <Typography className={classes.name} align="center">
            {item?.page_owner
              ? item?.page_owner?.title
              : item?.account?.display_name}
          </Typography>
        </div>
        <div className={classes.wrapButtonHost}>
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

  const renderHostGrow = () => {
    return (
      <Carousel
        title="Gặp gỡ người tổ chức"
        component={renderItem}
        data={listHostGrow}
        hiddenAction={true}
        styleRoot={{
          maxHeight: '380px',
          minHeight: '200px',
          height: 'calc(30vh + 155px)',
          overflowY: 'hidden',
          paddingRight: '10px',
          justifyContent: 'center',
          margin: '6px 0px 12px 0px'
        }}
        styleTitle={{ fontSize: 20, marginBottom: '-12px' }}
        itemComponentStyle={{
          height: '100%'
        }}
      />
    );
  };

  const renderText = (primaryText, secondaryText, secondaryColorText) => {
    return (
      <div className={classes.wrapFlex}>
        <Typography className={classes.titleInvest}>{primaryText}</Typography>
        <Typography
          className={classes.titleInvest}
          sx={{
            color: secondaryColorText,
            paddingLeft: '0px'
          }}
        >
          &nbsp;{secondaryText} {primaryText === 'Đã ủng hộ:' ? 'Coin' : 'VNĐ'}
        </Typography>
      </div>
    );
  };

  const renderGuest = () => {
    return (
      <div className={classes.wrapGuest}>
        {renderText(
          'Số vốn cần gọi:',
          handleNumber(growInfo?.target_value || ''),
          '#f3425f'
        )}
        {renderText(
          'Đã ủng hộ:',
          handleNumber(growInfo?.donate_value || ''),
          '#f3425f'
        )}
        <div className={classes.wrapSpaceBetween}>
          <div className={classes.wrapInfo}>
            <Typography className={classes.wrapTextInfo}>
              {growInfo.backers_count}
            </Typography>
            <Typography className={classes.wrapSecondaryTextInfo}>
              ỦNG HỘ
            </Typography>
          </div>
          <div className={classes.wrapInfo}>
            <Typography className={classes.wrapTextInfo}>
              {growInfo.followers_count}
            </Typography>
            <Typography className={classes.wrapSecondaryTextInfo}>
              QUAN TÂM
            </Typography>
          </div>
        </div>
        <div>
          <Typography className={classes.typography} variant="h6">
            <b>Đi cùng bạn bè</b>
          </Typography>
          <div className={classes.wrapListUser}>
            <ListButton
              item={listUserSuggest.filter(
                (el: any, index: any) => index < 3 && el
              )}
              typeAction={'action'}
            />
            <ButtonCustom
              label="Nhắn tin cho bạn bè"
              action={() => {
                history.push(`/messages/`);
              }}
              disabled={timeNow - timeEndGrow > 0 ? true : false}
            />
          </div>
        </div>
      </div>
    );
  };
  const renderLocationGrow = (location: any) => {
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
            alignItems: 'center'
          }}
        >
          <Typography
            style={{
              padding: '8px 12px 6px',
              fontWeight: 'bold'
            }}
            variant="h6"
          >
            <b>Địa điểm</b>
          </Typography>
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              padding: '20px',
              border: '1px solid #ced4da',
              borderRadius: '8px',
              flexDirection: 'column'
            }}
          >
            <Location
              locationSelected={location}
              draggable={false}
              IsShowButtonClickMyLocation={false}
            />
          </div>
        </div>
        <Box
          sx={{
            display: 'flex',
            marginTop: '10px',
            color: 'black'
          }}
        >
          <Typography
            sx={{
              fontSize: 15,
              color: '#65676b',
              padding: '8px'
            }}
          >
            {/* {`Địa chỉ: ${growInfo.address}`} */}
          </Typography>
        </Box>
      </Box>
    );
  };

  const fetchListHostGrow = async (id: any) => {
    let response = await getListHostGrow(id, null);
    if (response.status === 200) {
      setListHostGrow(response.data);
    }
  };

  const handleLikePage = async (id: any, action: any) => {
    try {
      let response: any = await likeFollowPage(id, action);
      if (response?.status === 200 && growInfo?.id) {
        fetchListHostGrow(growInfo.id);
      }
    } catch (error) {}
  };

  useEffect(() => {
    if (growInfo?.id) {
      fetchListHostGrow(growInfo?.id);
    }
  }, [growInfo]);

  return (
    <div className={classes.root}>
      <div className={classes.rootComponent}>
        {!isButtonResolution ? (
          <div>
            <div className={classes.wrapCol}>
              {growInfo?.project_relationship?.host_project ? (
                <NotiStatus
                  data={growInfo}
                  type="grow"
                  nameTitle="Dự án "
                  typeShow={growInfo?.project_relationship?.host_project}
                />
              ) : null}
              {growInfo?.project_relationship?.host_project &&
                renderAddInfoGrow &&
                renderAddInfoGrow()}
              <ItemDetailGrowIntro
                title={'Mô tả dự án'}
                content={convertStrings(growInfo?.description_project)}
              />
              <ItemDetailGrowIntro
                title={'Mô tả doanh nghiệp'}
                content={convertStrings(growInfo?.description_company)}
              />
              <ItemDetailGrowIntro
                title={'Mô tả kế hoạch dự án'}
                content={convertStrings(growInfo?.plan)}
              />
              <ItemDetailGrowIntro
                title={'Nguy cơ'}
                content={convertStrings(growInfo?.risks)}
              />
              <ItemDetailGrowIntro
                title={'Chính sách hoàn trả'}
                content={convertStrings(growInfo?.refund_policy)}
              />
              <ItemDetailGrowIntro
                title={'Số điện thoại liên hệ'}
                content={convertStrings(growInfo?.phone_number)}
              />
              {renderHostGrow()}
            </div>
            <div className={classes.wrapCol}>
              {renderIntroVideo(growInfo?.introduction_video)}
              {growInfo?.status === 'approved' ? renderGuest() : null}
              {renderButtonPitchdeck()}
              {renderButtonCommitment()}
              {!growInfo?.project_relationship?.host_project &&
                growInfo?.location &&
                renderLocationGrow(growInfo?.location)}
              {growInfo?.status === 'approved' ? renderGroupSuggest() : null}
            </div>
          </div>
        ) : (
          <div className={classes.wrapSpaceBetween}>
            <div className={classes.wrapCol} style={{ width: '60%' }}>
              <NotiStatus
                data={growInfo}
                type="grow"
                nameTitle="Dự án "
                typeShow={
                  growInfo?.project_relationship?.host_project ||
                  growInfo?.page_owner?.page_relationship?.role === 'owner' ||
                  growInfo?.page_owner?.page_relationship?.role === 'admin' ||
                  growInfo?.page_owner?.page_relationship?.role === 'moderator'
                }
              />
              <div style={{ marginTop: '14px' }}>
                <ItemDetailGrowIntro
                  title={'Mô tả dự án'}
                  content={convertStrings(growInfo?.description_project)}
                />
                <ItemDetailGrowIntro
                  title={'Mô tả doanh nghiệp'}
                  content={convertStrings(growInfo?.description_company)}
                />
                <ItemDetailGrowIntro
                  title={'Mô tả kế hoạch dự án'}
                  content={convertStrings(growInfo?.plan)}
                />
                <ItemDetailGrowIntro
                  title={'Nguy cơ'}
                  content={convertStrings(growInfo?.risks)}
                />
                <ItemDetailGrowIntro
                  title={'Chính sách hoàn trả'}
                  content={convertStrings(growInfo?.refund_policy)}
                />
                <ItemDetailGrowIntro
                  title={'Số điện thoại liên hệ'}
                  content={convertStrings(growInfo?.phone_number)}
                />
              </div>
              {renderHostGrow()}
            </div>
            <div
              className={classes.wrapCol}
              style={{
                width: '39%'
              }}
            >
              <div className={classes.wrapRelative}>
                <StickyBox offsetTop={70} offsetBottom={20}>
                  {renderIntroVideo(growInfo?.introduction_video)}
                  {growInfo?.status === 'approved' ? renderGuest() : null}
                  {growInfo?.project_relationship?.host_project &&
                    renderAddInfoGrow &&
                    renderAddInfoGrow()}
                  {renderButtonPitchdeck()}
                  {renderButtonCommitment()}
                  {!growInfo?.project_relationship?.host_project &&
                    growInfo?.location &&
                    renderLocationGrow(growInfo?.location)}
                  {growInfo?.status === 'approved'
                    ? renderGroupSuggest()
                    : null}
                </StickyBox>
              </div>
            </div>
          </div>
        )}
      </div>

      {openDialogInvite && growInfo?.id && (
        <DialogInvite
          open={openDialogInvite}
          setOpen={setOpenDialogInvite}
          title="Mời tham gia dự án"
          growId={growInfo?.id}
        />
      )}

      {openDialogDocument && (
        <DialogDocument
          open={openDialogDocument}
          typeFile={typeFile}
          setOpen={setOpenDialogDocument}
          info={growInfo}
        />
      )}
    </div>
  );
};

export default GrowDetailAbout;
