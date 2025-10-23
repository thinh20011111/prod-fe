/* eslint-disable no-console */ import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Skeleton,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import * as React from 'react';
import { styled } from '@mui/material/styles';
import { getUserInterestedOrGoingEvent } from 'src/apis/socialEvent.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { buttonColor, modalBackdrop, scrollStyle } from 'src/constants/styles';
import { getAccountBacker, listInterestGrowApi } from 'src/apis/socialGrow.api';

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

interface Props {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  eventId?: string; // Open button 'watch all' in event
  growId?: string; // Open button 'watch all' in project
}

type TypeMember = 'interested' | 'going' | 'donate';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    borderBottom: '0',
    ...scrollStyle,
    padding: '8px 16px'
  },
  '& .MuiPaper-root': {
    width: 500,
    height: 700
  },
  '& .MuiDialogTitle-root': {
    borderBottom: '1px solid rgba(0, 0, 0, 0.12)'
  }
}));

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};
export default function DialogViewGuestEvent(props: Props) {
  const { open, setOpen, eventId, growId } = props;
  const theme = useTheme();

  const [typeMember, setTypeMember] = React.useState<TypeMember>(
    eventId ? 'going' : 'donate'
  );
  const [data, setData] = React.useState<any>([]);
  const [hasMoreData, setHasMoreData] = React.useState(false);
  const maxIdRef = React.useRef(null);

  const fetchData = async (eventId, status) => {
    const res = eventId
      ? await getUserInterestedOrGoingEvent(eventId, { status, limit: 10 })
      : status === 'donate'
      ? await getAccountBacker(growId)
      : await listInterestGrowApi(growId);

    const dataResponse = eventId
      ? res.data
      : status === 'donate'
      ? res?.data?.data
      : res?.data;
    setData(dataResponse);
    setHasMoreData(dataResponse.length === 10);
  };

  const funcLoad = async () => {
    const pageLast = [...data].pop();
    const maxIdValue = pageLast?.id;
    // nếu maxId thay đổi mới call load more (tránh call lặp lại khi scroll)
    if (maxIdRef.current !== maxIdValue) {
      maxIdRef.current = maxIdValue;
      const res = await getUserInterestedOrGoingEvent(eventId, {
        status: typeMember,
        limit: 10,
        max_id: maxIdValue
      });
      if (res?.data?.length === 0) {
        setHasMoreData(false);
      } else {
        setData(prev => [...prev, ...res.data]);
        setHasMoreData(res?.data?.length === 10);
      }
    }
  };

  const onChangeType = (value: TypeMember) => {
    setTypeMember(value);
    fetchData(eventId, value);
  };

  React.useEffect(() => {
    fetchData(eventId, typeMember);
  }, [eventId]);

  const renderButtonAnTd = (type: any, field: any) => {
    return (
      <ButtonInherit
        label={
          <Typography
            sx={{
              fontSize: '14px',
              fontWeight: '600',
              color:
                typeMember === type ? buttonColor.backgroundColor : '#6e7074'
            }}
          >
            {`${field}`}
          </Typography>
        }
        style={{
          width: '110px',
          height: '60px',
          borderRadius: 0,
          borderBottom:
            typeMember === type
              ? `solid 3px ${buttonColor.backgroundColor}`
              : 'none',
          backgroundColor: theme.palette.anTd.primary
        }}
        action={() => onChangeType(type)}
      />
    );
  };

  return (
    <BootstrapDialog
      onClose={() => setOpen(false)}
      aria-labelledby="customized-dialog-title"
      open={open}
      fullWidth
      //TransitionComponent={Transition}
      BackdropProps={modalBackdrop}
    >
      <BootstrapDialogTitle
        id="customized-dialog-title"
        onClose={() => setOpen(false)}
      >
        <Typography
          style={{ fontWeight: 'bold', fontSize: 20 }}
          textAlign={'center'}
        >
          Khách mời
        </Typography>
      </BootstrapDialogTitle>

      <DialogContent
        sx={{
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
          overflow: 'hidden'
        }}
      >
        <Box
          sx={{
            width: '100%',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start'
          }}
        >
          {eventId && renderButtonAnTd('going', 'Sẽ tham gia')}
          {growId && renderButtonAnTd('donate', 'Đã ủng hộ')}
          {renderButtonAnTd('interested', 'Quan tâm')}
        </Box>
        <Box
          sx={{
            overflow: 'auto',
            height: '490px',
            ...(data?.length === 0 && {
              marginTop: '15px',
              display: 'flex',
              justifyContent: 'center'
            })
          }}
          onScroll={(e: any) => {
            const { scrollTop, scrollHeight, clientHeight } = e.target;
            if (scrollHeight - scrollTop <= clientHeight) funcLoad();
          }}
        >
          {data?.length > 0 ? (
            data.map((el: any, index) => (
              <ListItem
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  width: '100%',
                  height: '50px',
                  padding: '0px 8px'
                }}
              >
                <ListItemAvatar>
                  <AvatarSocial
                    type="feed"
                    avatarObj={
                      el.account.avatar_media ?? el.account.avatar_static
                    }
                    style={{ width: 36, height: 36, marginRight: '15px' }}
                  />
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography style={{ fontSize: '14px', fontWeight: '600' }}>
                      {el.account.display_name}
                    </Typography>
                  }
                />
              </ListItem>
            ))
          ) : (
            <Typography>Không có dữ liệu</Typography>
          )}
          {hasMoreData && (
            <Skeleton
              animation="wave"
              height={50}
              width="100%"
              sx={{ bgcolor: '#f0f0f0' }}
            />
          )}
        </Box>
      </DialogContent>
    </BootstrapDialog>
  );
}
