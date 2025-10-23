import React from 'react';
import { Theme, useMediaQuery } from '@mui/material';
import { makeStyles, createStyles } from '@mui/styles';

import { useRouteMatch } from 'react-router-dom';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import GrowDetailAbout from './GrowDetailTab/DetailGrowIntro/DetailGrowIntro';
import GrowDetailDiscussion from './GrowDetailTab/DetailGrowDiscussion';
import FAQ from 'src/components/FAQ';
import { CRUDFaqs, getListFaqs } from 'src/apis/socialGrow.api';
import DetailPhoto from 'src/pages/User/ProfileBody/DetailPhoto/Index';
import ListBackerGrow from './GrowDetailTab/ListBackerGrow';
import {
  createDirectMessage,
  getSubscriptionRoom
} from 'src/apis/socialChat.apis';
import { useDispatch, useSelector } from 'react-redux';
import { selectedUserBoxChat } from 'src/store/action/socialChatAction';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      rootRight: {
        height: '100%'
      },
      feed: {
        width: '100%'
      },
      grid: {
        height: '100%'
      },
      gridItem: {
        height: '100%'
      },
      typography: {
        padding: '8px 12px 6px',
        fontWeight: 'bold'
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
      }
    }),
  { index: 1 }
);

function Index(props) {
  const {
    refScroll,
    keyTab,
    growInfo,
    renderAddInfoGrow,
    listUserSuggest,
    listGroup,
    setOpenDialogShareToGroup,
    setShareTo,
    renderIntroVideo
  } = props;
  const classes = useStyles();
  const match: any = useRouteMatch();

  const [listFaq, setListFaq] = React.useState<any>([]);
  const [faqSelected, setFaqSelected] = React.useState<any>(null);
  const [openDialogDelete, setOpenDialogDelete] = React.useState(false);
  const [openDialogCreateFaq, setOpenDialogCreateFaq] = React.useState(false);
  const [isLoadingFaq, setIsLoadingFaq] = React.useState<any>(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const dispatch = useDispatch();
  const isCheckEmpty = useSelector(
    (state: any) => state.growReducer.isCheckEmptyLayout
  );
  const listPopupChat = useSelector(
    (state: any) => state.socialChatReducer.listPopupChat
  );
  const matches = useMediaQuery('(min-width:1000px)');
  const fetchListFaq = async id => {
    let response = await getListFaqs(id);
    if (response.status === 200) {
      setListFaq(response.data);
    }
  };

  React.useEffect(() => {
    if (growInfo?.info?.id) {
      fetchListFaq(growInfo?.info?.id);
    }
  }, [JSON.stringify(growInfo?.info?.id)]);

  const handleClose = () => {
    setOpenDialogDelete(false);
    setOpenDialogCreateFaq(false);
    setFaqSelected(null);
  };

  const handleCreateUpdate = async data => {
    setIsLoadingFaq(true);
    try {
      let res: any;
      if (faqSelected && Object.keys(faqSelected).length) {
        res = await CRUDFaqs(
          'patch',
          growInfo?.info?.id,
          faqSelected?.id,
          data
        );
      } else {
        res = await CRUDFaqs('post', growInfo?.info?.id, {}, data);
      }
      if (res.status === 200) {
        setIsLoadingFaq(false);
        handleClose();
        fetchListFaq(growInfo?.info?.id);
        setOpenSnackbar(true);
        if (faqSelected && Object.keys(faqSelected).length) {
          setNoti({
            code: 200,
            message: 'Chỉnh sửa câu hỏi thành công.'
          });
        } else {
          setNoti({
            code: 200,
            message: 'Tạo câu hỏi thành công.'
          });
        }
      }
    } catch (error) {
      setIsLoadingFaq(false);
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Đã xảy ra lỗi.Vui long thử lại'
      });
    }
  };

  const handleDeleteFaq = async () => {
    setIsLoadingFaq(true);
    try {
      let res = await CRUDFaqs(
        'delete',
        growInfo?.info?.id,
        faqSelected.id,
        {}
      );
      if (res.status === 200) {
        handleClose();
        fetchListFaq(growInfo?.info?.id);
        setIsLoadingFaq(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Xoá câu hỏi thành công.'
        });
      }
    } catch (error) {
      setIsLoadingFaq(false);
      setOpenSnackbar(true);

      setNoti({
        code: 400,
        message: 'Đã xảy ra lỗi.Vui long thử lại'
      });
    }
  };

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

  const renderBody = (keyTab: any) => {
    let result: any = null;
    switch (keyTab) {
      case 'about': {
        result = (
          <div style={{ width: '100%' }}>
            <GrowDetailAbout
              growInfo={growInfo?.info}
              renderAddInfoGrow={renderAddInfoGrow}
              renderIntroVideo={renderIntroVideo}
              listUserSuggest={listUserSuggest}
              listGroup={listGroup}
              setOpenDialogShareToGroup={setOpenDialogShareToGroup}
              setShareTo={setShareTo}
            />
          </div>
        );
        break;
      }
      case 'video': {
        result = (
          <div style={{ width: '100%' }}>
            <DetailPhoto growId={growInfo?.info?.id} />
          </div>
        );
        break;
      }
      case 'file': {
        result = (
          <div style={{ width: '100%' }}>
            <DetailPhoto growId={growInfo?.info?.id} />
          </div>
        );
        break;
      }
      case 'faq': {
        result = (
          <div style={{ width: '100%' }}>
            <FAQ
              data={growInfo.info}
              listUserSuggest={listUserSuggest}
              listGroup={listGroup}
              listFaq={listFaq}
              setShareTo={setShareTo}
              setOpenDialogShareToGroup={setOpenDialogShareToGroup}
              renderAddInfoGrow={renderAddInfoGrow}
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
              isLoadingFaq={isLoadingFaq}
              relationship={
                growInfo?.info?.project_relationship?.host_project ||
                growInfo?.info?.page_owner?.page_relationship?.role ===
                  'admin' ||
                growInfo?.info?.page_owner?.page_relationship?.role ===
                  'moderator'
              }
            />
          </div>
        );
        break;
      }
      case 'backer': {
        result = (
          <div
            style={{ width: '100%', marginBottom: '50px', marginTop: '20px' }}
          >
            <ListBackerGrow
              idGrow={growInfo?.info?.id}
              handleChatNow={handleChatNow}
            />
          </div>
        );
        break;
      }
      default:
        if (match.params?.id) {
          result = (
            <div style={{ width: '100%' }}>
              <GrowDetailDiscussion
                growInfo={growInfo?.info}
                refScroll={refScroll}
                renderAddInfoGrow={renderAddInfoGrow}
                listGroup={listGroup}
                setShareTo={setShareTo}
                setOpenDialogShareToGroup={setOpenDialogShareToGroup}
              />
            </div>
          );
        }
        break;
    }
    return result;
  };

  return (
    <div className={classes.root}>
      <div className={classes.feed}>
        {isCheckEmpty ? (
          <SocialEmptyLayout
            styles={{
              left: matches ? '50px' : '0px'
            }}
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
      bạn đang cố mở có chính xác không."
          />
        ) : (
          renderBody(keyTab.id ? keyTab.id : keyTab)
        )}
      </div>
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </div>
  );
}

export default Index;
