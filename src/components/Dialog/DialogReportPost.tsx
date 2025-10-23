import * as React from 'react';
import { TransitionProps } from '@mui/material/transitions';
import {
  TextField,
  Grid,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Slide,
  Radio,
  FormControl,
  RadioGroup,
  FormControlLabel
} from '@mui/material';
import { PAGE_TYPE } from 'src/constants/pageType';
import { listOptionReport } from 'src/constants/common';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, buttonStyle } from 'src/constants/styles';

export default function AlertDialogSlide(props) {
  const { open, setOpen, handleReport, info, type } = props;
  const [value, setValue] = React.useState('Spam');
  const [valueOption, setValueOption] = React.useState<any>('adminGroup');
  const [textReport, setTextReport] = React.useState('');
  const [showReportOption, setShowReportOption] = React.useState(false);

  const handleClose = () => {
    setOpen(false);
    setValue('Spam');
    setTextReport('');
    setValueOption('admin');
    setShowReportOption(false);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (showReportOption) {
      setValueOption((event.target as HTMLInputElement).value);
    } else {
      setValue((event.target as HTMLInputElement).value);
    }
  };

  const handleApplyReport = () => {
    if (type === PAGE_TYPE.group) {
      setShowReportOption(true);
    } else {
      let data = {
        entity_type: 'Status',
        entity_id: info?.id,
        report_category_id: value
      };
      handleReport(data);
      handleClose();
    }
  };

  const handleReportOption = () => {
    let data;
    if (valueOption === 'admin') {
      data = {
        entity_type: 'Status',
        entity_id: info?.id,
        report_category_id: value
      };
    } else if (valueOption === 'adminGroup') {
      data = {
        type: 'adminGroup',
        status_id: info?.id,
        category: value
      };
    }
    handleReport(data);
    handleClose();
  };

  const optionsReport = !showReportOption
    ? listOptionReport
    : [
        {
          id: 'adminGroup',
          value: 'Báo cáo cho quản trị viên nhóm'
        },
        {
          id: 'admin',
          value: 'Báo cáo cho quản trị viên chúng tôi xem xét'
        }
      ];

  return (
    <div>
      <Dialog
        open={open}
        //TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle>
          {showReportOption
            ? 'Bạn muốn báo cáo cho ai?'
            : 'Báo cáo bài viết này?'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid container spacing={2} item xs={12}>
              <Grid item xs={12}>
                <FormControl>
                  <RadioGroup
                    aria-labelledby="demo-controlled-radio-buttons-group"
                    name="controlled-radio-buttons-group"
                    value={showReportOption ? valueOption : value}
                    onChange={handleChange}
                  >
                    {optionsReport?.map((item: any) => (
                      <FormControlLabel
                        key={item.id}
                        value={item.id}
                        control={<Radio />}
                        label={item.value}
                      />
                    ))}
                  </RadioGroup>
                </FormControl>
              </Grid>
            </Grid>
            {showReportOption ? null : (
              <Grid item xs={12}>
                <TextField
                  placeholder="Mô tả thêm về lí do..."
                  fullWidth
                  multiline
                  rows={4}
                  value={textReport}
                  onChange={e => setTextReport(e.target.value)}
                />
              </Grid>
            )}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() =>
              showReportOption ? setShowReportOption(false) : handleClose()
            }
            style={{ ...buttonStyle, textTransform: 'none' }}
          >
            Hủy
          </Button>
          <ButtonInherit
            color={buttonColor.backgroundColor}
            label="Tạm dừng"
            action={() =>
              showReportOption ? handleReportOption() : handleApplyReport()
            }
          />
        </DialogActions>
      </Dialog>
    </div>
  );
}
