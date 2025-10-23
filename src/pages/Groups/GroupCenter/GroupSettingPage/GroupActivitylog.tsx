import {
  Box,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { boxShadow } from 'src/constants/styles';
import {
  convertISO8086toLTime,
  formatDateTimeToStringDateTime
} from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogActivityNote from 'src/components/Dialog/DialogActivityNote';
import parse from 'html-react-parser';
import _ from 'lodash';
import { useDispatch, useSelector } from 'react-redux';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';

const useStyles = makeStyles((theme: Theme) => ({
  divBox: {
    ...boxShadow,
    borderRadius: 10,
    width: '100%',
    padding: 15,
    marginBottom: 20
  },
  divCreateRule: {
    width: '88%',
    marginBottom: 20,
    marginTop: '-30px'
  },
  loading: { width: '97%', margin: 'auto' },
  text: {
    fontSize: '17px !important',
    fontWeight: 500,
    '& a': {
      textDecoration: 'none',
      fontWeight: 500,
      color: theme.palette.mode === 'light' ? '#000' : '#fff'
    }
  },
  btnNote: {
    borderLeft: 'solid 3px #CED0D4',
    paddingLeft: 20,
    // width: '70%',
    fontStyle: 'italic',
    fontSize: 16,
    wordBreak: 'break-all'
  }
}));

const GroupActivitylog = ({ idGroup }) => {
  const classes = useStyles();
  const [openNote, setOpenNote] = React.useState(false);
  const [logSelected, setLogSelected] = React.useState<any>(null);
  const activities = useSelector((state: any) => state.groupReducer.activities);
  const dispatch = useDispatch();
  const getLink = (item, type) => {
    if (type === 'account') {
      return `/user/${item.id}`;
    } else if (type === 'post') {
      return `/${idGroup}/posts/${item.id}`;
    }
  };
  const replaceText = (el, text) => {
    let newText = text;
    if (el?.account) {
      newText = newText.replaceAll(
        `[${el?.account?.id}]`,
        `<a target="_blank" href=${getLink(el?.account, 'account')}>${
          el?.account?.display_name
        }</a>`
      );
    }
    if (el?.partner) {
      newText = newText.replaceAll(
        `[${el?.partner?.id}]`,
        `<a target="_blank" href=${getLink(el?.partner, 'account')}>${
          el?.partner?.display_name
        }</a>`
      );
    }
    if (el?.entity_id) {
      newText = newText.replaceAll(
        `[${el?.entity_id}]`,
        `<a target="_blank" href=${getLink({ id: el?.entity_id }, 'post')}>${
          el?.title
        }</a>`
      );
    }
    return parse(newText);
  };
  return (
    <Box className={classes.divCreateRule}>
      {activities.length ? (
        Object.entries(
          _.groupBy(activities, function (data) {
            return formatDateTimeToStringDateTime(data.created_at, false);
          })
        ).map((item: any, index) => (
          <Box
            key={index + 'groupActivityLog'}
            className={classes.divBox}
            sx={{ backgroundColor: 'background.primary' }}
          >
            <div key={index} className={classes.text}>
              {item[0]}
            </div>

            {item[1].map((el: any, index) => (
              <ListItem key={index} sx={{ paddingRight: 0 }}>
                <div
                  style={{
                    width: 'calc(100% - 180px)',
                    display: 'flex'
                  }}
                >
                  <ListItemAvatar
                    style={{ marginBottom: 3, marginLeft: '-36px' }}
                  >
                    <AvatarSocial
                      type="activity_log"
                      style={{
                        width: 50,
                        height: 50,
                        marginTop: 5,
                        position: 'relative',
                        zIndex: 0
                      }}
                      avatarObj={el?.account?.avatar_media}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    id="switch-list-label-wifi"
                    style={{ marginLeft: '-13px' }}
                    primary={
                      <Typography className={classes.text}>
                        {replaceText(el, el?.description)}
                      </Typography>
                    }
                    secondary={
                      <>
                        <Typography style={{ fontSize: 15 }}>
                          {convertISO8086toLTime(el.created_at)},{' '}
                          {formatDateTimeToStringDateTime(el.created_at, false)}
                        </Typography>
                        <div className={classes.btnNote}>{el.note}</div>
                      </>
                    }
                  />
                </div>
                <div
                  style={{
                    width: 180,
                    display: 'flex',
                    justifyContent: 'flex-end'
                  }}
                >
                  <ButtonInherit
                    fullWidth
                    action={() => {
                      setOpenNote(true);
                      setLogSelected(el);
                    }}
                    style={{ marginRight: 0 }}
                    label={el.note ? 'Chỉnh sửa ghi chú' : 'Thêm ghi chú'}
                  />
                </div>
              </ListItem>
            ))}
          </Box>
        ))
      ) : (
        <>
          <p
            style={{
              margin: 20,
              marginBottom: 0,
              color: '#65676b',
              fontSize: 20,
              fontWeight: 700,
              textAlign: 'center'
            }}
          >
            Không có hoạt động của quản trị viên
          </p>
          <div style={{ margin: '20px auto', width: '50%' }}>
            <p
              style={{
                margin: 'auto 20px',
                marginBottom: 0,
                color: '#65676b',
                fontSize: 20,
                textAlign: 'center',
                width: '500px',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              Không có hoạt động nào trong các bộ lọc bạn chọn. Hãy thử thay đổi
              bộ lọc tìm kiếm rồi thử lại.
            </p>
          </div>
        </>
      )}

      <DialogActivityNote
        open={openNote}
        setOpen={setOpenNote}
        logSelected={logSelected}
        setLogSelected={setLogSelected}
      />
    </Box>
  );
};

export default GroupActivitylog;
