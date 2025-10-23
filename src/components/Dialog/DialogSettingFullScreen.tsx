import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Switch,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import { NavLink } from 'react-router-dom';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, modalBackdrop } from 'src/constants/styles';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
    height: '70vh'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiPaper-root': {
    width: '1200px',
    maxWidth: '1200px'
  }
}));

const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: 5,
    width: '100%',
    flexDirection: 'column',
    padding: '4px'
  },
  panelHeader: {
    width: '100%',
    display: 'flex',
    gap: '20px',
    alignItems: 'center'
  },
  panelBody: {
    width: '100%',
    paddingTop: '10px',
    paddingLeft: '40px'
  },
  wrapGHN: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '20px'
  },
  wrapGHNExpand: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px',
    marginTop: '20px',
    border: theme.palette.border.light
  },
  wrapGHNExpandChild: {
    padding: '20px',
    borderBottom: theme.palette.border.light,
    borderLeft: theme.palette.border.light,
    borderRight: theme.palette.border.light
  },
  textCod: {
    color: '#ee4d2d'
  },
  wrapSwitch: {
    display: 'flex',
    gap: '15px'
  },
  empty: { borderRight: theme.palette.border.light },
  wrapContent: {}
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
export default function ScrollDialog(props) {
  const { open, handleClose } = props;
  const classes = useStyles();
  const [expandedExpress, setExpandedExpress] = React.useState(true);
  const [expandedStandard, setExpandedStandard] = React.useState(true);
  const [expandedMore, setExpandedMore] = React.useState(true);
  const [expandedChildExpress, setExpandedChildExpress] = React.useState(false);
  const [expandedChildStandard, setExpandedChildStandard] =
    React.useState(false);
  const theme: any = useTheme();
  const [checked, setChecked] = React.useState(['ghn']);

  const handleToggle = (value: string) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  return (
    <div>
      <BootstrapDialog
        open={open}
        onClose={handleClose}
        scroll={'paper'}
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 20 }}
            textAlign={'center'}
          >
            Cài Đặt Vận Chuyển
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Box className={classes.root}>
            <Box className={classes.panelHeader}>
              <i className="fa-light fa-box fa-xl"></i>
              <ListItemText
                primary={
                  <Typography fontWeight={500} fontSize={18}>
                    Phương thức vận chuyển
                  </Typography>
                }
                secondary="Kích hoạt phương thức vận chuyển phù hợp"
              />
            </Box>
            <Box className={classes.panelBody}>
              <Box className={classes.wrapGHN}>
                <ListItemText primary="Express" />
                <ButtonInherit
                  label={!expandedExpress ? 'Mở rộng' : 'Thu gọn'}
                  endIcon={
                    !expandedExpress ? (
                      <i
                        style={{ fontSize: '13px' }}
                        className="fa-solid fa-chevron-down"
                      ></i>
                    ) : (
                      <i
                        style={{ fontSize: '13px' }}
                        className="fa-solid fa-chevron-up"
                      ></i>
                    )
                  }
                  action={() => setExpandedExpress(prev => !prev)}
                />
              </Box>
              <Collapse in={expandedExpress} timeout="auto" unmountOnExit>
                <Box className={classes.wrapGHNExpand}>
                  <Typography id="switch-list-label-ghn">
                    Hỏa Tốc{'  '}
                    <span className={classes.textCod}>
                      [COD đã được kích hoạt]
                    </span>
                  </Typography>
                  <Box className={classes.wrapSwitch}>
                    {!expandedChildExpress ? (
                      <Switch
                        edge="end"
                        onChange={handleToggle('ghn')}
                        checked={checked.indexOf('ghn') !== -1}
                        inputProps={{
                          'aria-labelledby': 'switch-list-label-ghn'
                        }}
                      />
                    ) : null}
                    <IconButton
                      onClick={() => setExpandedChildExpress(prev => !prev)}
                    >
                      {!expandedChildExpress ? (
                        <i
                          style={{ fontSize: '13px' }}
                          className="fa-solid fa-chevron-down"
                        ></i>
                      ) : (
                        <i
                          style={{ fontSize: '13px' }}
                          className="fa-solid fa-chevron-up"
                        ></i>
                      )}
                    </IconButton>
                  </Box>
                </Box>

                <Collapse
                  in={expandedChildExpress}
                  timeout="auto"
                  unmountOnExit
                >
                  <Grid container className={classes.wrapGHNExpandChild}>
                    <Grid item xs={7} className={classes.empty}></Grid>
                    <Grid item xs={5} className={classes.wrapContent}>
                      <List
                        sx={{
                          width: '100%',
                          bgcolor: 'background.paper'
                        }}
                      >
                        <ListItem>
                          <ListItemText
                            id="switch-list-label-wifi"
                            primary="Kích hoạt đơn vị vận chuyển này"
                          />
                          <Switch
                            edge="end"
                            onChange={handleToggle('wifi')}
                            checked={checked.indexOf('wifi') !== -1}
                            inputProps={{
                              'aria-labelledby': 'switch-list-label-wifi'
                            }}
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemText
                            id="switch-list-label-bluetooth"
                            primary="Kích hoạt COD"
                          />
                          <Switch
                            edge="end"
                            onChange={handleToggle('bluetooth')}
                            checked={checked.indexOf('bluetooth') !== -1}
                            inputProps={{
                              'aria-labelledby': 'switch-list-label-bluetooth'
                            }}
                          />
                        </ListItem>
                      </List>
                    </Grid>
                  </Grid>
                </Collapse>
              </Collapse>
              <Box className={classes.wrapGHN}>
                <ListItemText
                  primary="Standard"
                  secondary={
                    <Typography fontSize={14} sx={{ color: '#999' }}>
                      Phương thức vận chuyển chuyên nghiệp, nhanh chóng và đáng
                      tin cậy
                    </Typography>
                  }
                />
                <ButtonInherit
                  label={!expandedStandard ? 'Mở rộng' : 'Thu gọn'}
                  endIcon={
                    !expandedStandard ? (
                      <i
                        style={{ fontSize: '13px' }}
                        className="fa-solid fa-chevron-down"
                      ></i>
                    ) : (
                      <i
                        style={{ fontSize: '13px' }}
                        className="fa-solid fa-chevron-up"
                      ></i>
                    )
                  }
                  action={() => setExpandedStandard(prev => !prev)}
                />
              </Box>
              <Collapse in={expandedStandard} timeout="auto" unmountOnExit>
                <Box className={classes.wrapGHNExpand}>
                  <Typography id="switch-list-label-ghn">
                    Nhanh{'  '}
                    <span className={classes.textCod}>[COD đã tắt]</span>
                  </Typography>
                  <Box className={classes.wrapSwitch}>
                    {!expandedChildStandard ? (
                      <Switch
                        edge="end"
                        onChange={handleToggle('ghn')}
                        checked={checked.indexOf('ghn') !== -1}
                        inputProps={{
                          'aria-labelledby': 'switch-list-label-ghn'
                        }}
                      />
                    ) : null}
                    <IconButton
                      onClick={() => setExpandedChildStandard(prev => !prev)}
                    >
                      {!expandedChildStandard ? (
                        <i
                          style={{ fontSize: '13px' }}
                          className="fa-solid fa-chevron-down"
                        ></i>
                      ) : (
                        <i
                          style={{ fontSize: '13px' }}
                          className="fa-solid fa-chevron-up"
                        ></i>
                      )}
                    </IconButton>
                  </Box>
                </Box>

                <Collapse
                  in={expandedChildStandard}
                  timeout="auto"
                  unmountOnExit
                >
                  <Grid container className={classes.wrapGHNExpandChild}>
                    <Grid item xs={7} className={classes.empty}></Grid>
                    <Grid item xs={5} className={classes.wrapContent}>
                      <List
                        sx={{
                          width: '100%',
                          bgcolor: 'background.paper'
                        }}
                      >
                        <ListItem>
                          <ListItemText
                            id="switch-list-label-wifi"
                            primary="Kích hoạt đơn vị vận chuyển này"
                          />
                          <Switch
                            edge="end"
                            onChange={handleToggle('wifi')}
                            checked={checked.indexOf('wifi') !== -1}
                            inputProps={{
                              'aria-labelledby': 'switch-list-label-wifi'
                            }}
                          />
                        </ListItem>
                        <ListItem>
                          <ListItemText
                            id="switch-list-label-bluetooth"
                            primary="Kích hoạt COD"
                          />
                          <Switch
                            edge="end"
                            onChange={handleToggle('bluetooth')}
                            checked={checked.indexOf('bluetooth') !== -1}
                            inputProps={{
                              'aria-labelledby': 'switch-list-label-bluetooth'
                            }}
                          />
                        </ListItem>
                      </List>
                    </Grid>
                  </Grid>
                </Collapse>
              </Collapse>
              <Box className={classes.wrapGHN}>
                <ListItemText
                  primary="Thêm đơn vị vận chuyển"
                  secondary={
                    <Typography fontSize={14} sx={{ color: '#999' }}>
                      Các đơn vị vận chuyển khác được Emso hỗ trợ
                    </Typography>
                  }
                />
                <ButtonInherit
                  label={!expandedMore ? 'Mở rộng' : 'Thu gọn'}
                  endIcon={
                    !expandedMore ? (
                      <i
                        style={{ fontSize: '13px' }}
                        className="fa-solid fa-chevron-down"
                      ></i>
                    ) : (
                      <i
                        style={{ fontSize: '13px' }}
                        className="fa-solid fa-chevron-up"
                      ></i>
                    )
                  }
                  action={() => setExpandedMore(prev => !prev)}
                />
              </Box>
              <NavLink
                style={{
                  color: theme.palette.mode === 'dark' ? '#fffff' : '#050505',
                  fontWeight: 400,
                  fontSize: 12
                }}
                to="/terms_item/action_space_market?helpref=hc_enav"
              >
                Để đảm bảo việc vận chuyển hàng hóa một cách an toàn và hợp pháp
                người dùng cần đọc kỹ hướng dẫn của EMSO về danh mục hàng hóa
                không vận chuyển hoặc hạn chế vận chuyển trên công cụ không gian
                thương mại của emso
              </NavLink>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            label="Hủy"
            // color={buttonColor.backgroundColor}
            style={{ marginRight: 0, marginLeft: 5 }}
            action={handleClose}
          />
          <ButtonInherit
            label="Lưu"
            color={buttonColor.backgroundColor}
            style={{ marginRight: 0, marginLeft: 5 }}
            action={() => {}}
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
