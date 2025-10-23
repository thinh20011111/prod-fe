import React from 'react';
import {
  CardActionArea,
  CardActions,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Theme
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import ButtonCustom from 'src/components/Button/Button';
import { boxShadow, buttonColor } from 'src/constants/styles';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 20px 20px 20px',
    backgroundColor: '#fff',
    borderRadius: 10,
    position: 'sticky',
    top: '20px'
  },
  rootTitle: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  rootCard: {
    border: '1px solid rgba(0,0,0,0.1)',
    boxShadow: 'none !important',
    borderRadius: '10px !important'
  },
  textSpan: {
    color: buttonColor.backgroundColor,
    '&:hover': {
      cursor: 'pointer'
    }
  }
}));

const GroupSuggest = () => {
  const classes = useStyles();

  const group = {
    id: '2',
    title: 'Ngôi nhà hoa hồng',
    description: 'Nhóm của Hòa Thắng3',
    description_html: '&lt;p&gt;Nhóm của Hòa Thắng3&lt;/p&gt;',
    cover_image_url:
      'http://mxh.emso.asia/system/groups/cover_images/000/000/002/original/35248832_1821844107883358_868452227021275136_n.jpg',
    is_archived: false,
    member_count: 2,
    request_member_count: 0,
    created_at: '2022-02-16T17:05:30.997Z',
    slug: null,
    url: '/api/v1/groups/2',
    tags: ['hoathang'],
    group_category: {
      id: 2,
      text: 'Sports',
      created_at: '2022-02-09T17:33:21.823Z',
      updated_at: '2022-02-09T17:33:21.823Z'
    },
    requires_post_approval: false
  };

  return (
    <div className={classes.root} style={{ ...boxShadow }}>
      <div className={classes.rootTitle}>
        <div>
          <Typography variant="h6">
            <b>Gợi ý cho bạn</b>
          </Typography>
          <Typography variant="subtitle1">
            Nhóm mà bạn có thể quan tâm.
          </Typography>
        </div>
        <span className={classes.textSpan}>Xem thêm</span>
      </div>
      <div>
        <Card classes={{ root: classes.rootCard }}>
          <CardActionArea>
            <CardMedia
              component="img"
              height="140"
              image={group?.cover_image_url}
              alt="green iguana"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                {group?.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {group?.member_count} thành viên
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions>
            <ButtonCustom action={() => {}} icon={null} label="Tham gia nhóm" />
          </CardActions>
        </Card>
      </div>
    </div>
  );
};

export default GroupSuggest;
