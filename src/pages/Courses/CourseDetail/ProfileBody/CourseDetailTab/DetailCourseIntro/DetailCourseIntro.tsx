import { Box, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import StickyBox from 'react-sticky-box';
import { getListHostCourse } from 'src/apis/socialCourse.api';
import { likeFollowPage } from 'src/apis/socialPages.api';
import { useMatchMedia } from 'src/common/useMatchMedia';

import NotiStatus from 'src/components/Alert/NotiStatus';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import Carousel from 'src/components/Carousel';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import ListButton from 'src/components/List/ListButton';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import Location from 'src/components/SocialFieldUpdate/location';
import { buttonColor } from 'src/constants/styles';

import ItemDetailCourseIntro from './ItemDetailCourseIntro';
import { convertStrings } from 'src/common/convertStrings';
const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  typography: {
    padding: '8px 12px 6px',
    fontWeight: 'bold'
  },
  wrapGroupSuggest: {
    backgroundColor: theme.palette.background.primary,
    borderRadius: '10px',
    margin: '6px',
    padding: '0px 8px 8px 8px',
    width: '100%'
  },
  textMore: {
    color: `${buttonColor.backgroundColor} !important`,
    cursor: 'pointer !important',
    '&:hover': {
      textDecoration: 'underline !important'
    }
  },
  wrapListGroup: {
    padding: '0px 6px'
  },
  wrapContainer: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  rootItem: {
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
  },
  wrapItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
    cursor: 'pointer'
  },
  textItem: {
    fontWeight: '600 !important',
    fontSize: '17px !important',
    margin: '8px 0px !important'
  },
  wrapButtonAction: {
    paddingTop: '14px',
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    borderTop: 'solid 1px #d3d1d1'
  },
  wrapMap: {
    width: '100%',
    alignItems: 'center'
  },
  wrapLocation: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    padding: '20px',
    border: '1px solid #ced4da',
    borderRadius: '8px',
    // margin: '16px',
    flexDirection: 'column'
  },
  textLocation: {
    fontSize: '15px !important',
    color: '#65676b !important',
    padding: '8px !important'
  },
  rootContainer: {
    width: '100%',
    padding: '22px 0px',
    display: 'flex',
    alignItems: 'start'
  },
  divFullWidth: {
    width: '100%'
  },
  divFlexCol: {
    display: 'flex',
    flexDirection: 'column'
  },
  divSpaceBetween: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between'
  },
  wrapColLeft: {
    display: 'flex',
    flexDirection: 'column',
    width: '60%'
  },
  wrapColRight: {
    display: 'flex',
    flexDirection: 'column',
    width: '39%'
  },
  divRelative: {
    position: 'relative'
  }
}));

const CourseDetailAbout = (props: any) => {
  const classes = useStyles();
  const {
    courseInfo,
    renderAddInfoCourse,
    renderInforCommon,
    listGroup,
    setOpenDialogShareToGroup,
    setShareTo,
    renderIntroVideo
  } = props;
  const history = useHistory();
  const isButtonResolution = useMatchMedia('(min-width:1247px)', true);
  const [listHostCourse, setListHostCourse] = useState<any>([]);
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);

  const fetchListHostCourse = async (id: any) => {
    let response = await getListHostCourse(id, null);
    if (response.status === 200) {
      setListHostCourse(response.data);
    }
  };

  React.useEffect(() => {
    if (courseInfo?.id) {
      fetchListHostCourse(courseInfo.id);
    }
  }, [courseInfo]);
  const renderGroupSuggest = () => {
    return (
      <Box className={classes.wrapGroupSuggest}>
        <div className={classes.wrapContainer}>
          <Typography className={classes.typography} variant="h6">
            <b>Chia sẻ với nhóm</b>
          </Typography>
          <Typography
            variant="body1"
            className={classes.textMore}
            onClick={() => {
              setShareTo('group');
              setOpenDialogShareToGroup(true);
            }}
          >
            Xem tất cả
          </Typography>
        </div>
        <div className={classes.wrapListGroup}>
          <ListButton
            styleTitle={{
              display: '-webkit-box',
              WebkitLineClamp: 1,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              wordBreak: 'break-word'
            }}
            item={listGroup.filter((el: any, index: any) => index < 3 && el)}
            typeAction={'action'}
          />
        </div>
      </Box>
    );
  };
  const renderItem = (item: any, index: any) => {
    return (
      <div className={classes.rootItem}>
        <div
          className={classes.wrapItem}
          onClick={() => {
            item?.page || item?.page_owner
              ? history.push(
                  `/course/host?pageId=${
                    item?.page?.id ?? item?.page_owner?.id
                  }`
                )
              : history.push(`/course/host?userId=${item?.account?.id}`);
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
              item?.page_owner?.avatar_url ?? item?.account?.avatar_url
            }
          />

          <Typography className={classes.textItem} align="center">
            {item?.page_owner
              ? item?.page_owner?.title
              : item?.account?.display_name}
          </Typography>
        </div>
        <div className={classes.wrapButtonAction}>
          {/* luồng cũ khi là page đăng thì sẽ là like chứ không điều hướng đến page như user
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
          /> */}
          <ButtonInherit
            icon={<i className="fa-light fa-square-user"></i>}
            label={'Xem'}
            fullWidth={true}
            action={() => {
              item?.page_owner?.id
                ? history.push(`/page/${item?.page_owner?.id}`)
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

  const renderHostCourse = () => {
    return (
      <Carousel
        title="Thông tin giảng viên"
        component={renderItem}
        data={listHostCourse}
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
      <Box className={classes.wrapGroupSuggest}>
        <div className={classes.wrapMap}>
          <Typography className={classes.typography} variant="h6">
            <b>Địa điểm</b>
          </Typography>
          <div className={classes.wrapLocation}>
            <Location
              locationSelected={{
                lat: courseInfo?.location?.lat,
                lng: courseInfo?.location?.lng
              }}
            />
          </div>
          <Typography className={classes.textLocation}>
            Vị trí trên bản đồ
          </Typography>
        </div>
      </Box>
    );
  };

  const handleLikePage = async (id: any, action: any) => {
    try {
      let response: any = await likeFollowPage(id, action);
      if (response?.status === 200 && courseInfo?.id) {
        setListHostCourse(prev =>
          prev.map((item: any) => {
            if (item.page_owner.id === id) {
              return {
                ...item,
                page_owner: {
                  ...item.page_owner,
                  page_relationship: {
                    ...item.page_relationship,
                    like: action === 'unlikes' ? false : true
                  }
                }
              };
            } else {
              return item;
            }
          })
        );
      }
    } catch (error) {}
  };

  return (
    <div className={classes.root}>
      <div className={classes.rootContainer}>
        {!isButtonResolution ? (
          <div className={classes.divFullWidth}>
            <div className={classes.divFlexCol}>
              <div style={{ marginTop: '-12px' }}>
                {courseInfo?.course_relationships?.host_course ? (
                  <NotiStatus
                    data={courseInfo}
                    type="course"
                    nameTitle="Khoá học "
                    typeShow={courseInfo?.course_relationships?.host_course}
                  />
                ) : null}
              </div>
              {courseInfo?.course_relationship?.host_course &&
                renderAddInfoCourse &&
                renderAddInfoCourse()}
              <ItemDetailCourseIntro
                title={'Mô tả khóa học'}
                content={convertStrings(courseInfo?.description_course)}
              />
              {renderHostCourse()}
            </div>
            <div className={classes.divFlexCol}>
              {courseInfo?.introduction_video
                ? renderIntroVideo(courseInfo?.introduction_video)
                : null}
              {courseInfo?.location ? renderGuest() : null}
              {renderInforCommon()}
              {courseInfo?.status === 'approved' ? renderGroupSuggest() : null}
            </div>
          </div>
        ) : (
          <div className={classes.divSpaceBetween}>
            <div className={classes.wrapColLeft}>
              <div style={{ marginTop: '-12px' }}>
                {courseInfo?.course_relationships?.host_course ? (
                  <NotiStatus
                    data={courseInfo}
                    type="course"
                    nameTitle="Khoá học "
                    typeShow={courseInfo?.course_relationships?.host_course}
                  />
                ) : null}
              </div>
              <div style={{ marginTop: '12px' }}>
                <ItemDetailCourseIntro
                  title={'Lợi ích khóa học'}
                  content={convertStrings(courseInfo?.benefits)}
                />
                <ItemDetailCourseIntro
                  title={'Mô tả khóa học'}
                  content={convertStrings(courseInfo?.description_course)}
                />
                <ItemDetailCourseIntro
                  title={'Chính sách hoàn trả'}
                  content={convertStrings(courseInfo?.refund_policy)}
                />
                {renderHostCourse()}
              </div>
            </div>
            <div className={classes.wrapColRight}>
              <div className={classes.divRelative}>
                <StickyBox offsetTop={70} offsetBottom={20}>
                  {courseInfo?.introduction_video
                    ? renderIntroVideo(courseInfo?.introduction_video)
                    : null}
                  {courseInfo?.course_relationship?.host_course &&
                    renderAddInfoCourse &&
                    renderAddInfoCourse()}
                  {renderInforCommon()}
                  {courseInfo?.status === 'approved'
                    ? renderGroupSuggest()
                    : null}
                </StickyBox>
              </div>
            </div>
          </div>
        )}
      </div>
      {openDialogInvite && courseInfo?.id && (
        <DialogInvite
          open={openDialogInvite}
          setOpen={setOpenDialogInvite}
          title="Mời tham gia khóa học"
          courseId={courseInfo?.id}
        />
      )}
    </div>
  );
};

export default CourseDetailAbout;
