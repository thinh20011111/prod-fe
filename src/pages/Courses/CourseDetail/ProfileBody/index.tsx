import React, { useEffect, useState } from 'react';
import { Box, Theme, Typography } from '@mui/material';
import { makeStyles, createStyles } from '@mui/styles';

import { useRouteMatch } from 'react-router-dom';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import CourseDetailAbout from './CourseDetailTab/DetailCourseIntro/DetailCourseIntro';
import CourseDetailDiscussion from './CourseDetailTab/DetailCourseDiscussion';
import FAQ from 'src/components/FAQ';
import { CRUDFaqs, getListFaqs } from 'src/apis/socialCourse.api';
import DetailCourseLesson from './CourseDetailTab/DetailCourseLesson';
import DetailCourseRating from './CourseDetailTab/DetailCourseRating';
import DetailCoursePaid from './CourseDetailTab/DetailCoursePaid';
import {
  createDirectMessage,
  getSubscriptionRoom
} from 'src/apis/socialChat.apis';
import { selectedUserBoxChat } from 'src/store/action/socialChatAction';
import { useDispatch, useSelector } from 'react-redux';
const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      feed: {
        width: '100%'
      },
      root: {
        display: 'flex',
        [theme.breakpoints.up('xl')]: {
          width: '85%',
          maxWidth: '1180px'
        },
        [theme.breakpoints.down('xl')]: {
          width: '95%',
          maxWidth: 950
        },
        marginBottom: 20
      },
      width80: {
        width: '80%',
        marginBottom: '200px'
      },
      width100: {
        width: '100%',
        padding: '30px 0'
      },
      titleList: {
        fontSize: '22px !important',
        fontWeight: '700 !important',
        paddingBottom: '10px'
      }
    }),
  { index: 1 }
);

function Index(props) {
  const {
    refScroll,
    keyTab,
    courseInfo,
    renderGuest,
    renderDetailCourse,
    renderInforCommon,
    renderAddInfoCourse,
    listUserSuggest,
    listGroup,
    setOpenDialogShareToGroup,
    setShareTo,
    openSnackbar,
    setOpenSnackbar,
    renderIntroVideo,
    idPostDetail,
    setNoti,
    renderGroupSuggest
  } = props;

  const [listFaq, setListFaq] = useState<any>([]);
  const [openDialogDelete, setOpenDialogDelete] = useState(false);
  const [openDialogCreateFaq, setOpenDialogCreateFaq] = React.useState(false);
  const [faqSelected, setFaqSelected] = useState<any>(null);
  const dispatch = useDispatch();
  const listPopupChat = useSelector(
    (state: any) => state.socialChatReducer.listPopupChat
  );

  const handleChatNow = async (user: any) => {
    try {
      const existsPopup = listPopupChat.find(el =>
        el.conversation.rid.includes(user.id)
      );
      if (!existsPopup) {
        const response = await createDirectMessage(user?.username);

        if (response.status === 200) {
          const roomId = JSON.parse(response.data.message).result.rid;
          const res = await getSubscriptionRoom(roomId);
          dispatch(selectedUserBoxChat(res.data.subscription));
        }
      }
    } catch (error) {}
  };

  const fetchListFaq = async id => {
    let response = await getListFaqs(id);
    if (response.status === 200) {
      setListFaq(response.data);
    }
  };
  useEffect(() => {
    if (courseInfo?.info?.id) {
      fetchListFaq(courseInfo?.info?.id);
    }
  }, [JSON.stringify(courseInfo?.info?.id)]);

  const handleClose = () => {
    setOpenDialogDelete(false);
    setOpenDialogCreateFaq(false);
    setFaqSelected(null);
  };

  const handleCreateUpdate = async data => {
    let res: any;
    if (faqSelected && Object.keys(faqSelected).length) {
      res = await CRUDFaqs(
        'patch',
        courseInfo?.info?.id,
        faqSelected?.id,
        data
      );
    } else {
      res = await CRUDFaqs('post', courseInfo?.info?.id, {}, data);
    }
    if (res.status === 200) {
      handleClose();
      fetchListFaq(courseInfo?.info?.id);
    }
  };
  const handleDeleteFaq = async () => {
    let res = await CRUDFaqs(
      'delete',
      courseInfo?.info?.id,
      faqSelected?.id,
      {}
    );
    if (res.status === 200) {
      handleClose();
      fetchListFaq(courseInfo?.info?.id);
    }
  };

  const classes = useStyles();
  const match: any = useRouteMatch();

  const renderBody = (keyTab: any) => {
    let result: any = null;
    switch (keyTab) {
      case 'about': {
        result = (
          <div className={classes.feed}>
            <CourseDetailAbout
              courseInfo={courseInfo?.info}
              renderAddInfoCourse={renderAddInfoCourse}
              renderDetailCourse={renderDetailCourse}
              renderIntroVideo={renderIntroVideo}
              renderInforCommon={renderInforCommon}
              listUserSuggest={listUserSuggest}
              listGroup={listGroup}
              setOpenDialogShareToGroup={setOpenDialogShareToGroup}
              setShareTo={setShareTo}
              openSnackbar={openSnackbar}
              setOpenSnackbar={setOpenSnackbar}
            />
          </div>
        );
        break;
      }
      case 'rating': {
        result = (
          <div className={classes.feed}>
            <DetailCourseRating
              courseInfo={courseInfo?.info}
              refScroll={refScroll}
              renderAddInfoCourse={renderAddInfoCourse}
              setNoti={setNoti}
              setOpenSnackbar={setOpenSnackbar}
              openSnackbar={openSnackbar}
            />
          </div>
        );
        break;
      }
      case 'lessons': {
        result = (
          <div className={classes.width100}>
            <DetailCourseLesson
              courseInfo={courseInfo?.info}
              idLesson={idPostDetail}
            />
          </div>
        );
        break;
      }
      case 'faq': {
        result = (
          <div className={classes.width100}>
            <FAQ
              data={courseInfo}
              listUserSuggest={listUserSuggest}
              listGroup={listGroup}
              listFaq={listFaq}
              setShareTo={setShareTo}
              setOpenDialogShareToGroup={setOpenDialogShareToGroup}
              renderAddInfoCourse={renderAddInfoCourse}
              handleCreateUpdate={handleCreateUpdate}
              handleDeleteFaq={handleDeleteFaq}
              handleClose={handleClose}
              openDialogDelete={openDialogDelete}
              setOpenDialogDelete={setOpenDialogDelete}
              openDialogCreateFaq={openDialogCreateFaq}
              setOpenDialogCreateFaq={setOpenDialogCreateFaq}
              faqSelected={faqSelected}
              setFaqSelected={setFaqSelected}
              fetchListFaq={fetchListFaq}
              relationship={
                courseInfo?.info?.course_relationships?.host_course ||
                courseInfo?.info?.page_owner?.page_relationship?.role ===
                  'admin' ||
                courseInfo?.info?.page_owner?.page_relationship?.role ===
                  'moderator'
              }
            />
          </div>
        );
        break;
      }
      case 'paid': {
        result = (
          <div className={classes.width100}>
            <DetailCoursePaid
              idCourse={courseInfo?.info?.id}
              courseInfo={courseInfo?.info}
              handleChatNow={handleChatNow}
            />
          </div>
        );
        break;
      }
      default:
        if (match.params?.id) {
          result = (
            <div className={classes.feed}>
              <CourseDetailDiscussion
                courseInfo={courseInfo?.info}
                refScroll={refScroll}
                renderAddInfoCourse={renderAddInfoCourse}
                renderGuest={renderGuest}
                renderGroupSuggest={renderGroupSuggest}
              />
            </div>
          );
        }
        break;
    }
    return result;
  };

  const checkShowEmptyLayout = useSelector(
    (state: any) => state.courseReducer.isCheckEmptyLayout
  );

  return (
    <div className={classes.root}>
      <div className={classes.feed}>
        {!checkShowEmptyLayout ? (
          <SocialEmptyLayout
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
      bạn đang cố mở có chính xác không."
            styles={{ left: 0 }}
          />
        ) : (
          renderBody(keyTab.id)
        )}
      </div>
    </div>
  );
}

export default React.memo(Index);
