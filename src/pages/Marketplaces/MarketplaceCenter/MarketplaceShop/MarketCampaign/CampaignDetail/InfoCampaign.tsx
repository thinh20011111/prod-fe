import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Box, Container, Grid, Theme, Typography } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Tab from '@mui/material/Tab';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import { useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { CampaignDetail } from 'src/@types/marketplace';
import { getListCampaignEmsoApi } from 'src/apis/socialMarketplace.api';
import { convertISOToFormattedDate } from 'src/common/string';
import Loading from 'src/components/Loading/Loading';
import TextCollapse from 'src/components/TextCollapse/Index';
import { WebkitScrollbarRGB } from 'src/constants/styles';
import EndMessage from 'src/pages/Marketplaces/MarketComponents/EndMessage';

const useStyles = makeStyles((theme: Theme) => ({
  wrapContentCampaign: {
    margin: '0 0 16px',
    maxWidth: '1330px !important'
  },
  recommendedCampaign: {
    backgroundColor: theme.palette.background.primary,
    borderRadius: 8,
    padding: '16px',
    maxHeight: '420px',
    overflow: 'auto',
    minHeight: '40vh',
    ...WebkitScrollbarRGB(null)
  }
}));

interface InfoCampaignProps {
  detailCampaign: any;
}

const InfoCampaign = (props: InfoCampaignProps) => {
  const { detailCampaign } = props;

  const classes = useStyles();
  const history = useHistory();
  const match = useRouteMatch();
  const theme: any = useTheme();

  const [valueTab, setValueTab] = React.useState('info_detail');
  const [listRecommendedCampaign, setListRecommendedCampaign] = React.useState<
    CampaignDetail[]
  >([]);
  const [isLoadingCampRec, setIsLoadingCampRec] = React.useState(true);

  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const handleChangeTabs = (event: React.SyntheticEvent, newValue: string) => {
    setValueTab(newValue);
  };

  const getRecommendedCampaign = async () => {
    try {
      setIsLoadingCampRec(true);
      const res = await getListCampaignEmsoApi({
        status: 'upcoming',
        approval_status: 'approved',
        admin_campaign: true,
        limit: 20
      });

      if (res.status === 200) {
        setIsLoadingCampRec(false);

        const filterCampaign = res?.data?.data.filter(
          item => item?.id !== match?.params?.id
        );
        setListRecommendedCampaign(filterCampaign);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleClickListItem = campaign =>
    history.push(
      `/marketplace/shop/campaign_detail/${campaign?.id}?page_id=${productOwner.page_owner_id}&tab=info_campaign`
    );

  React.useEffect(() => {
    getRecommendedCampaign();
  }, [match?.params?.id]);

  return (
    <Container className={classes.wrapContentCampaign}>
      <Grid mt={0} container spacing={2}>
        <Grid item xs={12} lg={7}>
          <Box
            sx={{
              bgcolor: 'background.primary',
              borderRadius: '8px'
            }}
          >
            <Box sx={{ width: '100%', typography: 'body1' }}>
              <TabContext value={valueTab}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                  <TabList
                    onChange={handleChangeTabs}
                    sx={{
                      '& .MuiTabs-indicator': {
                        backgroundColor: '#7165e0'
                      }
                    }}
                  >
                    <Tab
                      sx={{
                        textTransform: 'capitalize',
                        color: `${theme.palette.text.primary} !important`
                      }}
                      label="Chi tiết chương trình"
                      value="info_detail"
                    />
                    <Tab
                      sx={{
                        textTransform: 'capitalize',
                        color: `${theme.palette.text.primary} !important`
                      }}
                      label="Điều kiện tham gia"
                      value="condition"
                    />
                  </TabList>
                </Box>
                <TabPanel
                  sx={{ padding: 2, minHeight: '40vh' }}
                  value="info_detail"
                >
                  <TextCollapse
                    style={{ fontSize: '16px' }}
                    data={detailCampaign?.description}
                  />
                </TabPanel>
                <TabPanel
                  sx={{ padding: 2, minHeight: '40vh' }}
                  value="condition"
                >
                  <TextCollapse
                    style={{ fontSize: '16px' }}
                    data={detailCampaign?.conditions_participation}
                  />
                </TabPanel>
              </TabContext>
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} lg={5}>
          <Box className={classes.recommendedCampaign}>
            <Typography fontWeight={500}>Chiến dịch đề xuất cho bạn</Typography>
            <List
              sx={{
                width: '100%',
                borderRadius: '8px'
              }}
            >
              {listRecommendedCampaign?.length > 0 ? (
                listRecommendedCampaign?.map((campaign: CampaignDetail) => (
                  <>
                    <ListItem
                      key={campaign?.id}
                      onClick={() => handleClickListItem(campaign)}
                      sx={{ alignItems: 'center', cursor: 'pointer' }}
                    >
                      <ListItemAvatar sx={{ minWidth: 116 }}>
                        <Avatar
                          sx={{ height: 60, width: 100, borderRadius: '8px' }}
                          variant="square"
                          alt={campaign.title}
                          src={
                            campaign.first_banner?.preview_url ??
                            campaign.first_banner?.url
                          }
                        />
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography
                            gutterBottom
                            fontWeight={500}
                            color="#f3425f"
                          >{`${convertISOToFormattedDate(
                            campaign.start_date
                          )} đến ${convertISOToFormattedDate(
                            campaign.due_date
                          )}`}</Typography>
                        }
                        secondary={
                          <React.Fragment>
                            <Typography
                              sx={{ display: 'inline', fontWeight: '500' }}
                              component="span"
                              color="text.primary"
                            >
                              {`${campaign?.title
                                ?.charAt(0)
                                ?.toUpperCase()}${campaign?.title?.slice(1)}`}
                            </Typography>
                          </React.Fragment>
                        }
                      />
                    </ListItem>
                    <Divider component="li" sx={{ marginLeft: '132px' }} />
                  </>
                ))
              ) : isLoadingCampRec ? (
                <Loading style={{ margin: '20px 0' }} />
              ) : (
                <EndMessage />
              )}
            </List>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default InfoCampaign;
