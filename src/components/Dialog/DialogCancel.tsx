import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  IconButton,
  Radio,
  RadioGroup,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import { getListCancelReasonApi } from 'src/apis/socialMarketplace.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, buttonStyle, modalBackdrop } from 'src/constants/styles';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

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

const useStyles = makeStyles((theme: any) => ({
  wrapLoading: {
    width: '100%',
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  }
}));

export default function CustomizedDialogs(props) {
  const {
    title,
    text,
    open,
    handleClose,
    action,
    labelButton,
    colorButton,
    loading,
    contentDialog,
    alignText,
    hiddenButton,
    styleDialogContent,
    maxWidth,
    typeConfirm,
    notCancel,
    reasonSelected,
    setReasonSelected
  } = props;

  const [listReason, setListReason] = React.useState<any>([]);
  const classes = useStyles();
  const [isLoading, setIsLoading] = React.useState<any>(true);
  const fetchListCancel = async () => {
    try {
      let res = await getListCancelReasonApi({ cancel_type: 'buyer' });
      if (res.status === 200) {
        setListReason(() => res.data.reverse());
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    fetchListCancel();
    return () => {
      setListReason([]);
    };
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setReasonSelected((event.target as HTMLInputElement).value);
  };

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        maxWidth={maxWidth ?? undefined}
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 20 }}
            textAlign={alignText ?? 'start'}
          >
            Lý do hủy
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent
          // dividers={!hiddenButton}
          style={{ ...styleDialogContent }}
        >
          {isLoading ? (
            <Box className={classes.wrapLoading}>
              <CircularProgress />
            </Box>
          ) : listReason?.length ? (
            <RadioGroup
              aria-labelledby="demo-error-radios"
              name="quiz"
              value={reasonSelected}
              onChange={handleChange}
            >
              {listReason.map(item => (
                <FormControlLabel
                  key={item.id}
                  value={item.id}
                  control={<Radio />}
                  label={item.text}
                />
              ))}
            </RadioGroup>
          ) : (
            <Typography>Không có dữ liệu</Typography>
          )}
        </DialogContent>
        {!hiddenButton && (
          <DialogActions>
            <Button
              onClick={handleClose}
              style={{
                ...buttonStyle,
                textTransform: 'none'
              }}
            >
              {notCancel ? null : 'Không phải bây giờ'}
            </Button>

            <ButtonInherit
              action={() => {
                if (typeConfirm !== 'market') {
                  handleClose();
                }
                action();
              }}
              disabled={!reasonSelected}
              color={colorButton || buttonColor.backgroundColor}
              style={{ fontSize: '14px' }}
              label={labelButton ? labelButton : 'Xóa'}
              loading={loading}
            />
          </DialogActions>
        )}
      </BootstrapDialog>
    </div>
  );
}
