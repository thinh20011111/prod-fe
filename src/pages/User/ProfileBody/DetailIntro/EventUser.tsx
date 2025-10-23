import React from 'react';import _ from 'lodash';
import { Typography } from '@mui/material';
import DialogEditEventUser from './DialogEditEventUser';
import { makeStyles } from '@mui/styles';
import { Theme } from '@mui/material';
import { buttonColor } from 'src/constants/styles';
import DialogEventLife from 'src/components/Dialog/DialogEventLife/DialogEventLife';
import CUPost from 'src/components/CUPost';
const useStyles = makeStyles((theme: Theme) => ({
  wrapAddAction: {
    display: 'flex',
    color: buttonColor.backgroundColor,
    alignItems: 'center',
    padding: '10px 0px !important',
    '&:hover': {
      cursor: 'pointer'
    }
  },
}));
export default function FolderList(props) {
  const { userInfo, lifeEvents } = props;
  const [listInforEvent, setListInforEvent] = React.useState<any>([]);
  const classes = useStyles();
  const [openDialogLifeEvent, setOpenDialogLifeEvent] = React.useState(false);
  const [eventLife, setEventLife] = React.useState<any>(null);
  const [files, setFiles] = React.useState<any>([]);
  const [lifeEvent, setLifeEvent] = React.useState<any>();
  const [type, setType] = React.useState<any>('header-post');
  const [openCUPost, setOpenCUPost] = React.useState(false);
  const [post, setPost] = React.useState<any>();
  React.useEffect(() => {
    if (lifeEvents.length > 0) {
      setListInforEvent(
        Object.entries(
          _.groupBy(lifeEvents, function (data) {
            return new Date(data?.life_event?.start_date).getFullYear();
          })
        )?.map((item: any, index) => ({
          id: index,
          title: new Date(item[0]).getFullYear() ?? null,
          icon: 'fas fa-briefcase fa-xl',
          data: item[1]
        })).reverse()
      );
    }
  }, [lifeEvents?.length]);

  return (
    <>
      <React.Fragment>
        <Typography style={{ fontWeight: 500, fontSize: 17 }}>
          Sự kiện trong đời
        </Typography>
        <div
          onClick={() => setOpenDialogLifeEvent(true)}
          className={classes.wrapAddAction}
        >
          <i
            style={{
              borderRadius: '50%',
              border: `1px solid ${buttonColor.backgroundColor}`,
              width: 30,
              height: 30,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: 5
            }}
            className="fa-solid fa-plus"
          ></i>{' '}
          &nbsp;
          <Typography style={{ fontWeight: 500, marginLeft: 5 }}>
            Thêm thông tin mới
          </Typography>
        </div>
        {lifeEvents.length > 0 ? (
          <DialogEditEventUser
            userInfo={userInfo}
            listInfoOverview={listInforEvent}
          />
        ) : (
          <div style={{ marginTop: '15px' }}>Chưa có thông tin để hiển thị</div>
        )}
      </React.Fragment>
      {openDialogLifeEvent && (
        <DialogEventLife
          open={openDialogLifeEvent}
          handleClose={() => {
            setOpenDialogLifeEvent(false);
            setType('header-post');
            setOpenCUPost(false);
          }}
          setOpenCUPost={setOpenCUPost}
          files={files}
          setFiles={setFiles}
          setLifeEvent={setLifeEvent}
          eventLife={eventLife}
          setEventLife={setEventLife}
        />
      )}
              {type !== 'edit' ? (
          <CUPost
            type="header-post"
            openCUPost={openCUPost}
            setOpenCUPost={setOpenCUPost}
            handleFinal={() => {
              setOpenCUPost(false);
            }}
            newFiles={files}
            newLifeEvent={lifeEvent}
          />
        ) : (
          <CUPost
            type="update"
            post={post}
            openCUPost={openCUPost}
            setOpenCUPost={setOpenCUPost}
            handleFinal={() => {
              setOpenCUPost(false);
            }}
          />
        )}
    </>
  );
}
