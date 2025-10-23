import * as React from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Chip,
  Theme,
  Grid
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import { makeStyles } from '@mui/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { listOptionRule } from 'src/constants/common';
import { RegText, collapseString } from 'src/common/string';
import InputText from 'src/components/Input/SocialInput/InputText';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';

import { CUDRuleGroupApi } from 'src/apis/socialGroup';
import { getRuleGroupReq } from 'src/store/action/socialGroupAction';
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

const stylesChip = {
  margin: '5px 10px 5px 0 !important',
  fontSize: '15px !important',
  fontWeight: 600
};

const useStyles = makeStyles((theme: Theme) => ({
  chip: stylesChip,
  chipSelected: {
    ...stylesChip,
    backgroundColor: '#E7F3FF !important',
    color: `${buttonColor.backgroundColor} !important`
  }
}));

export default function CustomizedDialogs(props) {
  const { open, setOpen, ruleSelected, setRuleSelected } = props;
  const classes = useStyles();
  const dispatch = useDispatch();
  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};
  const [loading, setLoading] = React.useState(false);

  const handleClose = () => {
    setOpen(false);
    formik.resetForm();
    setRuleSelected && setRuleSelected(null);
    setLoading(false);
  };
  const [chipSelected, setChipSelected] = React.useState<any>(null);

  const validationSchema = Yup.object({
    title: Yup.string()
      // .matches(RegText, 'Tên người dùng không được chứa ký tự đặc biệt')
      .transform(value => (typeof value === 'string' ? value.trim() : value))
      .max(100, 'Không vượt quá 100 ký tự')
      .nullable(),
    description: Yup.string()
      .transform(value => (typeof value === 'string' ? value.trim() : value))
      .max(500, 'Không vượt quá 500 ký tự')
      .nullable()
  });

  const handleCreateUpdate = async data => {
    let res: any;
    if (ruleSelected && Object.keys(ruleSelected).length) {
      res = await CUDRuleGroupApi('update', groupSelected.id, data, {
        rule_id: ruleSelected.id
      });
    } else {
      res = await CUDRuleGroupApi('create', groupSelected.id, data, {});
    }
    if (res.status === 200) {
      setOpen(false);
      setLoading(false);
      dispatch(getRuleGroupReq(groupSelected.id));
      setChipSelected(null);
      formik.resetForm()
      if (open === false) {
        handleClose();
      }
    }
  };

  const formik = useFormik({
    initialValues: {
      title: '',
      description: ''
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      try {
        handleCreateUpdate(values);
      } catch (e) {
        console.log(e);
      }
    }
  });

  React.useEffect(() => {
    if (chipSelected) {
      let rule: any = listOptionRule?.find((el: any) => el.id === chipSelected);
      formik.setValues({
        title: rule?.title,
        description: rule?.description
      });
    } else {
      formik.resetForm();
    }
  }, [chipSelected]);

  React.useEffect(() => {
    if (ruleSelected && Object.keys(ruleSelected).length) {
      formik.setValues({
        title: ruleSelected?.title,
        description: ruleSelected?.description
      });
    }
  }, [JSON.stringify(ruleSelected)]);

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 21 }}
            textAlign={'center'}
          >
            {ruleSelected && Object.keys(ruleSelected).length
              ? 'Chỉnh sửa quy tắc'
              : 'Thiết lập quy tắc'}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers>
          {ruleSelected && Object.keys(ruleSelected).length ? null : (
            <>
              <Typography style={{ fontWeight: '500', fontSize: 20 }}>
                Quy tắc mẫu
              </Typography>
              <div style={{ margin: '10px 0px' }}>
                {listOptionRule?.map((el: any, index) => (
                  <Chip
                    key={index}
                    className={
                      chipSelected === el.id
                        ? classes.chipSelected
                        : classes.chip
                    }
                    onClick={() => {
                      if (chipSelected && el.id === chipSelected) {
                        setChipSelected(null);
                      } else {
                        setChipSelected(el.id);
                      }
                    }}
                    key={el.id}
                    label={collapseString(el.title, 29)}
                  />
                ))}
              </div>
            </>
          )}
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Typography style={{ fontWeight: '500', fontSize: 20 }}>
                Viết riêng quy tắc
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <InputText
                field="title"
                formik={formik}
                required
                fullWidth
                placeholder="Tiêu đề"
              />
            </Grid>
            <Grid item xs={12}>
              <InputText
                field="description"
                formik={formik}
                required
                fullWidth
                placeholder="Mô tả"
                multiline
                rows={4}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            style={{
              // ...buttonStyle,
              textTransform: 'none'
            }}
            action={handleClose}
            label="Hủy"
          />

          <ButtonInherit
            disabled={
              !formik.values.title.length ||
              !formik.values.description.length ||
              Object.keys(formik.errors).length > 0
            }
            action={() => {
              formik.submitForm();
              setLoading(true);
            }}
            color={buttonColor.backgroundColor}
            label={
              ruleSelected && Object.keys(ruleSelected).length ? 'Lưu' : 'Tạo'
            }
            loading={loading}
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
