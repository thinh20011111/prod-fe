import { Box, CardMedia, Chip, Stack, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React, { CSSProperties } from 'react';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { CampaignDetail } from 'src/@types/marketplace';
import { convertISOToFormattedDate } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirm from 'src/components/Dialog/DialogConfirm';
import { buttonColor, lineClamp } from 'src/constants/styles';

// onClick thẻ cha khiến kể cả khi nút trong thẻ cha có action khác vẫn thực hiênj action của thẻ cha
// Sự kiện nổi bọt

const useStyles = makeStyles((theme: Theme) => ({
  containerCard: {
    height: '380px',
    width: '100%',
    borderRadius: '8px',
    border: theme.palette.border.light,
    boxShadow: theme.palette.boxShadow.primary,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer'
  },
  textSecondary: {
    color: theme.palette.text.secondary
  }
}));

interface CardCampaignProps {
  campaign: CampaignDetail;
}

const CardCampaign = ({ campaign }: CardCampaignProps) => {
  const classes = useStyles();
  const history = useHistory();
  const productOwner = useSelector(
    (state: any) => state.productReducer.productOwner
  );

  const now = new Date();
  const startRegisDate = new Date(campaign?.start_registration_date);
  const endRegisDate = new Date(campaign?.end_registration_date);
  const isRegistrationDate = now >= startRegisDate && now <= endRegisDate;

  const pageInfo = useSelector((state: any) => state.pageReducer.info);
  const [openDialogConfirm, setOpenDialogConfirm] =
    React.useState<boolean>(false);

  const campaignStatus =
    campaign.status === 'upcoming'
      ? {
          title: 'Sắp diễn ra',
          bgColor: '#ffa023d7'
        }
      : campaign.status === 'now'
      ? { title: 'Đang diễn ra', bgColor: '#ff4600eb' }
      : { title: 'Đã kết thúc', bgColor: '#7165E0' };

  const start_date = convertISOToFormattedDate(campaign.start_date);
  const due_date = convertISOToFormattedDate(campaign.due_date);

  return (
    <>
      <Box
        className={classes.containerCard}
        onClick={() => {
          if (pageInfo?.status === 'pending') {
            setOpenDialogConfirm(true);
          }
          history.push(
            `/marketplace/shop/campaign_detail/${campaign?.id}?page_id=${productOwner?.page_owner_id}&tab=info_campaign`
          );
        }}
      >
        <CardMedia
          component="img"
          width="100%"
          height={180}
          src={
            campaign?.first_banner?.preview_url ??
            campaign?.first_banner?.remote_url ??
            campaign?.first_banner?.url
          }
          alt={campaign.title}
        />
        <Box
          sx={{
            height: 'calc(100% - 180px)',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            padding: '16px'
          }}
        >
          <Typography
            fontSize={16}
            fontWeight={500}
            sx={{ ...(lineClamp(1) as CSSProperties) }}
          >
            {`${campaign?.title
              ?.charAt(0)
              ?.toUpperCase()}${campaign?.title?.slice(1)}`}
          </Typography>
          <Typography fontSize={14} fontWeight={500} gutterBottom>
            {`${start_date} - ${due_date}`}
          </Typography>
          <Typography
            mt={'4px'}
            fontSize={14}
            className={classes.textSecondary}
            sx={{ ...(lineClamp(2) as CSSProperties) }}
          >
            {campaign?.description}
          </Typography>

          <Stack direction="row" alignItems="end">
            <Typography
              fontWeight={500}
              fontSize={14}
              className={classes.textSecondary}
            >
              {` Có ${
                campaign?.shop_registration_count ?? 0
              } gian hàng đã đăng ký`}
            </Typography>
            <Chip
              size="small"
              sx={{
                width: '86px',
                ml: 'auto',
                borderRadius: '2px',
                bgcolor: campaignStatus.bgColor,
                color: '#fff'
              }}
              label={
                <Typography fontSize={12} fontWeight={500}>
                  {campaignStatus.title}
                </Typography>
              }
            />
          </Stack>

          <ButtonInherit
            color={isRegistrationDate ? buttonColor.backgroundColor : ''}
            style={{ margin: 'auto 0 0' }}
            label={isRegistrationDate ? 'Đăng ký ngay' : 'Xem chi tiết'}
            action={() => {
              if (pageInfo?.status === 'pending') {
                setOpenDialogConfirm(true);
              } else {
                history.push(
                  `/marketplace/shop/campaign_detail/${campaign?.id}?page_id=${productOwner?.page_owner_id}&tab=info_campaign`
                );
              }
            }}
          />
        </Box>
      </Box>
      {openDialogConfirm && (
        <DialogConfirm
          title={`Thông báo`}
          type="box_confirm"
          text={
            'Tài khoản của bạn đang trong thời gian chuẩn bị khóa. Không thể tham gia các chương trình khuyến mãi của EMSO'
          }
          open={openDialogConfirm}
          handleClose={() => setOpenDialogConfirm(false)}
          alignText="center"
          lableButton="OK"
        />
      )}
    </>
  );
};

export default CardCampaign;
