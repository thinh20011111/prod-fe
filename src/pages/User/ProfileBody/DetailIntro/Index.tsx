import { Box, Grid, Skeleton, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { useHistory, useRouteMatch } from 'react-router-dom';
import EventUser from './EventUser';
import InforFamily from './InforFamily';
import InformationSimple from './InformationSimple';
import PlaceLive from './PlaceLive';
import ViewUser from './ViewUser';
import WorkStudy from './WorkStudy';
import { getCityApi } from 'src/apis/socialPost.api';
import {
  getRelationshipCategories,
  getRelationshipFamily,
  searchFriendUser
} from 'src/apis/socialUser';

const useStyles = makeStyles((theme: any) => ({
  root: {
    marginTop: 20,
    marginBottom: 25,
    padding: 10,
    borderRadius: 10,
    width: '100%',
    ...boxShadow
  },
  buttonMenu: {
    padding: '7px 4px',
    '&:hover': {
      cursor: 'pointer',
      backgroundColor: theme.palette.background.secondary
    },
    borderRadius: 8,
    marginRight: 5,
    marginTop: 7,
    fontWeight: 500
  },
  selected: {
    padding: '7px 4px',
    '&:hover': {
      cursor: 'pointer'
    },
    backgroundColor: '#F0F2F5',
    color: '#050505',
    borderRadius: 8,
    marginRight: 5,
    marginTop: 7,
    fontWeight: 500
  },
  gridData: {
    flex: 1,
    padding: '0px 10px',
    borderLeft: '1px solid rgba(0,0,0,0.1)'
  }
}));

interface Props {
  aboutUser?: any;
  lifeEvents?: any;
  setAboutUser?: React.Dispatch<React.SetStateAction<any>>;
  isLoading?: boolean;
}

const Index = (props: Props) => {
  const { aboutUser, lifeEvents, setAboutUser, isLoading } = props;
  const classes = useStyles();
  const history = useHistory();
  const match: any = useRouteMatch();
  const [friend, setFriend] = React.useState<any>([]);
  const [relationshipCategories, setRelationshipCategories] =
    React.useState<any>([]);
  const [familyCategories, setFamilyCategories] = React.useState<any>([]);
  const [keyword, setKeyword] = React.useState<any>('');
  const [locationOptions, setLocationOptions] = React.useState<any>([]);

  const listMenu = [
    {
      id: 'about_overview',
      label: 'Tổng quan',
      action: () => {
        history.push(
          `/user/${
            aboutUser?.username ? aboutUser?.username : aboutUser?.id
          }/intro/about_overview`
        );
      }
    },
    {
      id: 'about_work_and_education',
      label: 'Công việc và học vấn',
      action: () => {
        history.push(
          `/user/${
            aboutUser?.username ? aboutUser?.username : aboutUser?.id
          }/intro/about_work_and_education`
        );
      }
    },
    {
      id: 'about_places',
      label: 'Nơi từng sống',
      action: () => {
        history.push(
          `/user/${
            aboutUser?.username ? aboutUser?.username : aboutUser?.id
          }/intro/about_places`
        );
      }
    },
    {
      id: 'about_contact_and_basic_info',
      label: 'Thông tin cơ bản',
      action: () => {
        history.push(
          `/user/${
            aboutUser?.username ? aboutUser?.username : aboutUser?.id
          }/intro/about_contact_and_basic_info`
        );
      }
    },
    {
      id: 'about_family_and_relationships',
      label: 'Gia đình và các mối quan hệ',
      action: () => {
        history.push(
          `/user/${
            aboutUser?.username ? aboutUser?.username : aboutUser?.id
          }/intro/about_family_and_relationships`
        );
      }
    },
    {
      id: 'about_life_events',
      label: 'Sự kiện trong đời',
      action: () => {
        history.push(
          `/user/${
            aboutUser?.username ? aboutUser?.username : aboutUser?.id
          }/intro/about_life_events`
        );
      }
    }
  ];

  React.useEffect(() => {
    fetchCategories('relationship');
    fetchCategories('family');
    fetchFriend();
  }, []);

  React.useEffect(() => {
    let params = keyword
      ? {
          keyword
        }
      : {};

    fetchListLocation(params);
  }, [keyword]);

  const fetchListLocation = async params => {
    let res = await getCityApi(params);
    if (res.status === 200) {
      setLocationOptions(res.data);
    }
  };

  const fetchFriend = async () => {
    let response: any = await searchFriendUser('', null);
    if (response.status === 200) {
      let array: any = [];
      response.data.data?.forEach((el: any) => {
        array.push({
          id: el.id,
          title: el.display_name ? el.display_name : el.username,
          url: el?.avatar_media
        });
      });
      setFriend(array);
    }
  };

  const fetchCategories = async type => {
    let response;
    if (type === 'relationship') {
      response = await getRelationshipCategories();
    } else if (type === 'family') {
      response = await getRelationshipFamily();
    }

    if (response.status === 200) {
      const data = response.data?.map((el: any) => ({
        ...el,
        label: el.name
      }));
      if (type === 'relationship') {
        setRelationshipCategories([
          {
            id: null,
            name: 'Trạng thái',
            has_partner: false,
            label: 'Trạng thái'
          },
          ...data
        ]);
      } else if (type === 'family') {
        setFamilyCategories(
          response.data?.map((el: any) => ({
            ...el,
            label: el.name
          }))
        );
      }
    }
  };

  const renderListMenu = () => {
    return (
      <Box>
        <Typography variant="h6">
          <b>Giới thiệu</b>
        </Typography>
        {listMenu?.map((item: any, index) => (
          <div
            key={index}
            className={
              match?.params?.tab === item.id
                ? classes.selected
                : classes.buttonMenu
            }
            onClick={item.action}
          >
            {item.label}
          </div>
        ))}
      </Box>
    );
  };

  const renderDataMenu = () => {
    switch (match?.params?.tab) {
      case 'about_overview':
        return (
          <ViewUser
            setAboutUser={setAboutUser}
            aboutUser={aboutUser}
            userInfo={aboutUser?.general_information}
            relationshipInfo={aboutUser?.account_relationship}
            friend={friend}
            setFriend={setFriend}
            relationshipCategories={relationshipCategories}
            setRelationshipCategories={setRelationshipCategories}
            familyCategories={familyCategories}
            setFamilyCategories={setFamilyCategories}
            locationOptions={locationOptions}
            setLocationOptions={setLocationOptions}
          />
        );
      case 'about_work_and_education': {
        return <WorkStudy userInfo={aboutUser} lifeEvents={lifeEvents} />;
      }
      case 'about_places':
        return (
          <PlaceLive
            setAboutUser={setAboutUser}
            aboutUser={aboutUser}
            userInfo={aboutUser?.general_information}
            relationshipInfo={aboutUser?.account_relationship}
            friend={friend}
            setFriend={setFriend}
            relationshipCategories={relationshipCategories}
            setRelationshipCategories={setRelationshipCategories}
            familyCategories={familyCategories}
            setFamilyCategories={setFamilyCategories}
            locationOptions={locationOptions}
            setLocationOptions={setLocationOptions}
          />
        );
      case 'about_contact_and_basic_info':
        return (
          <InformationSimple
            setAboutUser={setAboutUser}
            aboutUser={aboutUser}
            userInfo={aboutUser?.general_information}
            relationshipInfo={aboutUser?.account_relationship}
            friend={friend}
            setFriend={setFriend}
            relationshipCategories={relationshipCategories}
            setRelationshipCategories={setRelationshipCategories}
            familyCategories={familyCategories}
            setFamilyCategories={setFamilyCategories}
            locationOptions={locationOptions}
            setLocationOptions={setLocationOptions}
          />
        );
      case 'about_family_and_relationships':
        return (
          <InforFamily
            setAboutUser={setAboutUser}
            aboutUser={aboutUser}
            userInfo={aboutUser?.general_information}
            relationshipInfo={aboutUser?.account_relationship}
            friend={friend}
            setFriend={setFriend}
            relationshipCategories={relationshipCategories}
            setRelationshipCategories={setRelationshipCategories}
            familyCategories={familyCategories}
            setFamilyCategories={setFamilyCategories}
            locationOptions={locationOptions}
            setLocationOptions={setLocationOptions}
          />
        );
      case 'about_life_events':
        return <EventUser userInfo={aboutUser} lifeEvents={lifeEvents} />;
      default:
        return <div>Chưa có thông tin để hiển thị</div>;
    }
  };
  return (
    <Box
      className={classes.root}
      sx={{ backgroundColor: 'background.primary' }}
    >
      <Grid container>
        <Grid item xs={4}>
          {renderListMenu()}
        </Grid>
        {isLoading ? (
          <Grid className={classes.gridData} item xs={8}>
            <Skeleton variant="text" sx={{ width: '100px', height: '35px' }} />
            {Array.from(new Array(3)).map((item: any, index) => (
              <Box
                sx={{
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'center',
                  padding: '10px 0'
                }}
                key={index + ' '}
              >
                <Skeleton variant="circular" width={40} height={40} />
                <Box>
                  <Skeleton
                    variant="text"
                    sx={{ width: '300px', height: '25px' }}
                  />
                  <Skeleton
                    variant="text"
                    sx={{ width: '210px', height: '25px' }}
                  />
                </Box>
              </Box>
            ))}
          </Grid>
        ) : (
          <Grid className={classes.gridData} item xs={8}>
            {renderDataMenu()}
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default Index;
