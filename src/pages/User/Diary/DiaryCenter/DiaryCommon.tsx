import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import {
  List,
  ListItem,
  ListItemText,
  Typography,
  useTheme
} from '@mui/material';
import Avatar from '@mui/material/Avatar';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import * as React from 'react';
import { useHistory, useRouteMatch } from 'react-router-dom';

export default function FolderList() {
  const theme = useTheme();
  const match = useRouteMatch();
  const history = useHistory();
  const listHistory = [
    {
      id: '1',
      icon: 'fa-solid fa-magnifying-glass',
      title: 'Lịch sử xem bài viết',
      action: () => {
        history.push('common/historyPost');
      }
    },
    {
      id: '2',
      icon: 'fa-solid fa-magnifying-glass',
      title: 'Lịch sử tìm kiếm',
      action: () => {
        history.push('common/historySearch');
      }
    },
    {
      id: '3',
      icon: 'fa-solid fa-users',
      title: 'Nhóm bạn đã tìm kiếm',
      action: () => {
        history.push('common/historyGroup');
      }
    },
    {
      id: '4',
      icon: 'fa-solid fa-thumbs-up',
      title: 'Trang, lượt thích Trang và sở thích',
      action: () => {
        history.push('common/historyPageLikes');
      }
    },
    {
      id: '5',
      icon: 'fa-solid fa-comment',
      title: 'Bình luận',
      action: () => {
        history.push('common/comments');
      }
    },
    {
      id: '6',
      icon: 'fa-solid fa-thumbs-up',
      title: 'Lượt thích và cảm xúc',
      action: () => {
        history.push('common/reactions_logs');
      }
    },
    {
      id: '7',
      icon: 'fa-solid fa-signs-post',
      title: 'Bài viết, lượt checkin, ảnh và video của bạn',
      action: () => {
        history.push('common/all_status_logs');
      }
    },
    {
      id: '8',
      icon: 'fa-solid fa-signs-post',
      title: 'Bài viết của bạn trên dòng thời gian của người khác',
      action: () => {
        history.push('common/other_timelines_status');
      }
    },
    {
      id: '9',
      icon: 'fa-solid fa-signs-post',
      title: 'Bài viết người khác đăng lên bảng feed của bạn',
      action: () => {
        history.push('common/your_timelines_statuses');
      }
    },
    {
      id: '10',
      icon: 'fa-solid fa-signs-post',
      title: 'Livestream',
      action: () => {
        history.push('common/livestream');
      }
    },
    {
      id: '11',
      icon: 'fa-solid fa-signs-post',
      title: 'Bài viết và bình luận có gắn thẻ bạn',
      action: () => {
        history.push('common/status_mentions');
      }
    },
    {
      id: '12',
      icon: 'fa-solid fa-signs-post',
      title: 'Ảnh và video có gắn thẻ bạn',
      action: () => {
        history.push('common/media_mentions');
      }
    }
  ];
  return (
    <List sx={{ width: '100%', bgcolor: 'background.primary', marginTop: 3 }}>
      {listHistory.map((item: any, index) => {
        return (
          <React.Fragment key={index}>
            <ListItem button divider onClick={item.action}>
              <ListItemAvatar>
                <Avatar
                  sx={{
                    backgroundColor:
                      theme.palette.mode === 'light' ? '#e4e6eb' : '#3e4042'
                  }}
                >
                  <i
                    style={{ color: theme.palette.text.primary }}
                    className={item.icon}
                  ></i>
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Typography style={{ fontWeight: '500' }}>
                    {item.title}
                  </Typography>
                }
              />
              <NavigateNextIcon />
            </ListItem>
          </React.Fragment>
        );
      })}
    </List>
  );
}
