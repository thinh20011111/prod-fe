import * as React from 'react';
import {
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Theme,
  Typography,
  ListItemIcon
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { handleTimeShow } from 'src/helpers/string';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { buttonColor } from 'src/constants/styles';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';

const useStyles = makeStyles((theme: Theme) => ({
  listButton: {
    display: 'flex'
  }
  // Nếu có yêu cầu hidden text và hiển thị ... cuối dòng
  // lineClamp: {
  //   display: '-webkit-box',
  // WebkitLineClamp: '1',
  // WebkitBoxOrient: 'vertical',
  //   overflow: 'hidden',
  //   overflowWrap: 'break-word'
  // }
}));

export default function CheckboxListSecondary({
  memberRequest,
  action,
  isLoading,
  setIsLoading
}) {
  const classes = useStyles();
  const [idButton, setIdButton] = React.useState<string>('');
  return (
    <List dense sx={{ width: '100%' }}>
      {memberRequest.map((value: any) => {
        const labelId = `checkbox-list-secondary-label-${value.id}`;
        return (
          <div key={value.id} style={{ marginBottom: 20 }}>
            <ListItem
              secondaryAction={
                <div className={classes.listButton}>
                  <ButtonInherit
                    label="Phê duyệt"
                    color={buttonColor.backgroundColor}
                    action={() => {
                      setIsLoading(true);
                      action({
                        account_id: value.account.id,
                        type: 'approved'
                      });
                      setIdButton(value.id);
                    }}
                    loading={isLoading && idButton === value.id}
                  />

                  <ButtonInherit
                    label="Từ chối"
                    action={() =>
                      action({
                        account_id: value.account.id,
                        type: 'rejected'
                      })
                    }
                  />
                </div>
              }
              disablePadding
            >
              <ListItemAvatar>
                <AvatarSocial
                  style={{ width: 60, height: 60, marginRight: 7 }}
                  type="feed"
                  avatarObj={value.account.avatar_media}
                  isPopup={true}
                  object={value.account}
                />
              </ListItemAvatar>
              <ListItemText
                id={labelId}
                primary={
                  <NameSocial
                    isPopup
                    name={value.account?.display_name}
                    object={value.account}
                  />
                }
                secondary={
                  <Typography>
                    Đã yêu cầu {handleTimeShow(value.created_at)}
                  </Typography>
                }
              />
            </ListItem>
            <List style={{ marginLeft: '53px', padding: 0 }}>
              <ListItem style={{ paddingTop: 0, paddingBottom: 5 }}>
                <ListItemIcon>
                  <i className="fas fa-user-friends"></i>
                </ListItemIcon>
                <ListItemText
                  style={{ marginLeft: '-25px' }}
                  primary={
                    <>
                      <b>{value.account?.followers_count}</b> người theo dõi.
                      Đang theo dõi <b>{value.account?.following_count}</b>{' '}
                      người
                    </>
                  }
                />
              </ListItem>
              <ListItem style={{ paddingTop: 0, paddingBottom: 5 }}>
                <ListItemIcon>
                  <i className="fas fa-clock"></i>
                </ListItemIcon>
                <ListItemText
                  style={{ marginLeft: '-25px' }}
                  primary={
                    <>
                      Ngày tạo tài khoản:{' '}
                      {formatDateTimeToStringDateTime(
                        value.account?.created_at,
                        false
                      )}
                    </>
                  }
                />
              </ListItem>
              <ListItem style={{ paddingTop: 0, paddingBottom: 5 }}>
                <ListItemIcon>
                  <i className="fas fa-quote-left"></i>
                </ListItemIcon>
                <ListItemText
                  style={{ marginLeft: '-25px' }}
                  primary="Sống tại Hà Nội"
                />
              </ListItem>
            </List>

            {value.answers.length ? (
              <div>
                <Typography
                  style={{
                    fontSize: 17,
                    fontWeight: 500,
                    margin: '0 0 10px 0'
                  }}
                >
                  Trả lời câu hỏi
                </Typography>
                <div>
                  {value.answers?.map((el: any, index) => (
                    <>
                      <Divider />
                      <div style={{ margin: 10 }} key={index}>
                        <Typography
                          style={{ fontSize: 17, fontWeight: 500 }}
                          // className={classes.lineClamp}
                          sx={{
                            overflow: 'hidden',
                            overflowWrap: 'break-word'
                          }}
                        >
                          Câu hỏi {index + 1}: {el.question_text}
                        </Typography>
                        <Typography>
                          <span style={{ fontWeight: 500 }}>Trả lời:</span>{' '}
                          {el.answer?.map(item => (
                            <Typography
                              // className={classes.lineClamp}
                              sx={{
                                overflow: 'hidden',
                                overflowWrap: 'break-word'
                              }}
                            >
                              {item}
                            </Typography>
                          ))}
                        </Typography>
                      </div>
                    </>
                  ))}
                </div>
              </div>
            ) : null}

            {memberRequest.length >= 2 ? (
              <Divider style={{ margin: '20px 8px' }} />
            ) : null}
          </div>
        );
      })}
    </List>
  );
}
