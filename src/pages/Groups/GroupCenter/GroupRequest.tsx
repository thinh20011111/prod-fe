import React from 'react';import {
  Button,
  Typography,
  Theme,
  Grid,
  Box,
  Skeleton,
  Stack
} from '@mui/material';
import { buttonStyle } from 'src/constants/styles';
import {
  getListGroupResponseApi,
  getListGroupRequestApi
} from 'src/apis/socialGroup';
import search from 'src/assets/images/group/search.svg';
import GroupList from './GroupList';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles((theme: Theme) => ({
  wrapText: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '17px !important',
    fontWeight: '500 !important'
  },
  wrapEmpty: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: ' center',
    marginTop: 30
  },
  wrapContentEmpty: {
    margin: 20,
    color: '#65676b',
    fontSize: '20px !important',
    fontWeight: '700 !important',
    textAlign: 'center'
  },
  subText: {
    fontSize: '15px !important',
    fontWeight: '500 !important'
  },
  rootCard: {
    border: '1px solid rgba(0,0,0,0.1)',
    boxShadow: 'none !important',
    borderRadius: '10px !important'
  }
}));

const GroupRequest = props => {
  const { type } = props;
  const classes = useStyles();
  const [dataGroup, setDataGroup] = React.useState<any>({
    data: [],
    meta: { total: 0 }
  });

  let buttonCSS = {
    ...buttonStyle,
    height: 42,
    borderRadius: 2,
    textTransform: 'none',
    margin: '10px 0px'
  };

  const [isLoading, setIsLoading] = React.useState<Boolean>(true);

  const fetchData = async maxId => {
    let response;
    if (type === 'response') {
      response = await getListGroupResponseApi({
        max_id: maxId,
        role: 'member'
      });
    } else if (type === 'request') {
      response = await getListGroupRequestApi({ max_id: maxId });
    } else {
      response = await getListGroupResponseApi({
        max_id: maxId,
        role: 'admin'
      });
    }

    if (response.status === 200) {
      if (type === 'response') {
        setDataGroup(prev => ({
          ...response.data,
          data: [
            ...prev.data,
            ...response.data.data?.map((el: any) => el.group)
          ]
        }));
      } else if (type === 'request') {
        setDataGroup(prev => ({
          ...response.data,
          data: [...prev.data, ...response.data.data]
        }));
      } else {
        setDataGroup(prev => ({
          ...response.data,
          data: [
            ...prev.data,
            ...response.data.data?.map((el: any) => el.group)
          ]
        }));
      }

      setIsLoading(false);
    }
  };

  const handleFetchData = () => {
    let groupLast = [...dataGroup.data].pop();
    let maxId = groupLast?.id;
    fetchData(maxId);
  };

  React.useEffect(() => {
    fetchData('');
  }, []);

  return (
    <div>
      <Typography className={classes.subText}>
        {dataGroup.meta.total}{' '}
        {type === 'response'
          ? 'lời mời tham gia'
          : type === 'request'
          ? 'yêu cầu tham gia'
          : 'lời mời làm quản trị viên'}
      </Typography>

      {dataGroup.data.length ? (
        <GroupList
          listGroups={dataGroup.data}
          setListGroups={setDataGroup}
          typeItem="request-group"
          type={type}
          classify="scrollTransverse"
        />
      ) : isLoading ? (
        <Grid container spacing={1}>
          {Array.from(Array(4).keys()).map((item: any, index) => (
            <Grid
              key={index + 'groupRequest'}
              item
              sx={{
                display: 'flex',
                flexDirection: 'column',
                my: 2
              }}
              xs={12}
              sm={6}
              md={4}
              xl={3}
            >
              <Box
                sx={{
                  bgcolor: 'background.primary',
                  borderRadius: 2,
                  p: 2
                }}
              >
                <Skeleton
                  width="100%"
                  animation="wave"
                  height={260}
                  sx={{ borderRadius: 2, m: '-40px 0 -10px' }}
                ></Skeleton>
                <Stack justifyContent="end">
                  <Skeleton animation="wave" width="100%"></Skeleton>
                  <Skeleton animation="wave" width="80%"></Skeleton>
                  <Skeleton
                    animation="wave"
                    height={60}
                    sx={{ mt: 2 }}
                  ></Skeleton>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>
      ) : (
        <div className={classes.wrapEmpty}>
          <img src={search} alt="search" width={92} height={92} />
          <Typography className={classes.wrapContentEmpty}>
            Không có kết quả nào được tìm thấy
          </Typography>
        </div>
      )}
      {dataGroup.meta.total > dataGroup.data.length && (
        <Button onClick={handleFetchData} sx={buttonCSS} fullWidth>
          <Typography className={classes.wrapText}>
            Xem thêm &nbsp; <i className="fa-solid fa-caret-down"></i>
          </Typography>
        </Button>
      )}
    </div>
  );
};

export default GroupRequest;
