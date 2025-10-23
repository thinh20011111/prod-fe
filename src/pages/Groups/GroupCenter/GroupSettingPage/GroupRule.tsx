import {
  Box,
  Button,
  ClickAwayListener,
  Divider,
  ListItem,
  ListItemAvatar,
  ListItemText,
  MenuItem,
  Paper,
  Popper,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import { useDispatch, useSelector } from 'react-redux';
import { CUDRuleGroupApi } from 'src/apis/socialGroup';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogCreateUpdateRule from 'src/components/Dialog/DialogCreateUpdateRule';
import { boxShadow, buttonStyle } from 'src/constants/styles';
import { getRuleGroupReq } from 'src/store/action/socialGroupAction';
import ButtonInherit from 'src/components/Button/ButtonInherit';

const useStyles = makeStyles((theme: Theme) => ({
  divCreateRule: {
    ...boxShadow,
    borderRadius: 10,
    width: '40%',
    padding: 15,
    [theme.breakpoints.down('xl')]: {
      width: '50%'
    }
  },
  divFlex: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  paper: {
    width: '100%',
    marginBottom: 20
  },
  divMore: {
    '&:hover': {
      cursor: 'pointer'
    },
    marginLeft: '5px'
  },
  paperMenu: {
    boxShadow:
      'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0,0,0,0.05) 0px 0px 0px 1px, rgba(0,0,0,0.1) 0px 10px 15px -3px, rgba(0,0,0,0.05) 0px 4px 6px -2px'
  }
}));

const GroupRule = props => {
  const { rulePosts } = props;
  const classes = useStyles();
  const dispatch = useDispatch();

  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};
  const [openDialogRule, setOpenDialogRule] = React.useState(false);
  const [state, setState] = React.useState<any>([]);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [openDialogDelete, setOpenDialogDelete] = React.useState(false);
  const [ruleSelected, setRuleSelected] = React.useState<any>(null);

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
    return;
  };

  const handleClose = () => {
    setOpenDialogDelete(false);
    setRuleSelected(null);
  };

  const handleDeleteRule = async () => {
    let res = await CUDRuleGroupApi(
      'delete',
      groupSelected.id,
      {},
      {
        rule_id: ruleSelected.id
      }
    );
    if (res.status === 200) {
      handleClose();
      dispatch(getRuleGroupReq(groupSelected.id));
    }
  };

  const handleUpdate = async (ruleSelected, data) => {
    let res = await CUDRuleGroupApi('update', groupSelected.id, data, {
      rule_id: ruleSelected.id
    });

    if (res.status === 200) {
      dispatch(getRuleGroupReq(groupSelected.id));
    }
  };

  function onDragEnd(result) {
    if (!result.destination) {
      return;
    }

    if (result.destination.index === result.source.index) {
      return;
    }

    const quotes = reorder(
      state,
      result.source.index,
      result.destination.index
    );

    const dataSource: any = Array.from(state);
    const dataSourceAfter: any = Array.from(state);

    let [ruleMoveBefore] =
      result.destination.index - 1 >= 0
        ? dataSource.splice(result.destination.index - 1, 1)
        : [];

    const [removed] = dataSource.splice(result.source.index, 1);
    let [ruleMoveAfter] = dataSourceAfter.splice(result.destination.index, 1);
    let data =
      ruleMoveBefore && ruleMoveAfter
        ? {
            position: (2 * result.destination.index + 3) / 2
          }
        : {
            position: result.destination.index + 1
          };

    handleUpdate(removed, data);

    setState(quotes);
  }

  const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);

    return result;
  };

  React.useEffect(() => {
    if (rulePosts.length) {
      setState(rulePosts);
    }
  }, [JSON.stringify(rulePosts)]);

  const listMoreAction = [
    {
      id: 1,
      value: 'Chỉnh sửa quy tắc',
      action: () => {
        setOpenDialogRule(true);
        handleCloseMenu();
      }
    },
    {
      id: 2,
      value: 'Xóa quy tắc',
      action: () => {
        setOpenDialogDelete(true);
        handleCloseMenu();
      }
    }
  ];

  return (
    <>
      <Box
        className={classes.divCreateRule}
        sx={{ backgroundColor: 'background.primary' }}
      >
        <div className={classes.divFlex}>
          <Typography variant="h6">Quy tắc nhóm</Typography>

          <ButtonInherit
            style={{ ...buttonStyle, textTransform: 'none' }}
            disabled={rulePosts.length >= 10}
            label={'Tạo quy tắc'}
            action={() => setOpenDialogRule(true)}
          />
        </div>
      </Box>

      <Box
        sx={{
          marginTop: '20px',
          marginBottom: '20px',
          backgroundColor: 'background.primary'
        }}
        className={classes.divCreateRule}
      >
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="d">
            {provided => (
              <div ref={provided.innerRef} {...provided.droppableProps}>
                {state.map((t: any, i: any) => (
                  <Draggable key={t.id} draggableId={`${t.id}`} index={i}>
                    {p => (
                      <Box
                        className={classes.paper}
                        ref={p.innerRef}
                        {...p.draggableProps}
                        {...p.dragHandleProps}
                        key={t.id}
                      >
                        <ListItem
                          style={{ width: '100%' }}
                          alignItems="flex-start"
                        >
                          <ListItemAvatar>
                            <i className="fas fa-grip-vertical"></i>
                          </ListItemAvatar>
                          <ListItemText
                            style={{ marginLeft: '-25px' }}
                            primary={
                              <div
                                style={{
                                  display: 'flex',
                                  marginBottom: 10,
                                  alignItems: 'flex-start'
                                }}
                              >
                                <Typography
                                  style={{ fontWeight: 500, marginRight: 15 }}
                                >
                                  {i + 1}
                                </Typography>
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    flexGrow: 1
                                  }}
                                >
                                  <Typography
                                    style={{
                                      fontWeight: 500,
                                      wordBreak: 'break-word'
                                    }}
                                  >
                                    {t.title}
                                  </Typography>
                                  <div
                                    onClick={e => {
                                      handleClick(e);
                                      setRuleSelected(t);
                                    }}
                                    className={classes.divMore}
                                  >
                                    <i className="fas fa-ellipsis-h"></i>
                                  </div>
                                </div>
                              </div>
                            }
                            secondary={
                              <div style={{ marginLeft: 23 }}>
                                <Typography
                                  component="span"
                                  variant="body2"
                                  color="text.primary"
                                  sx={{
                                    wordBreak: 'break-word'
                                  }}
                                >
                                  {t.description}
                                </Typography>
                              </div>
                            }
                          />
                        </ListItem>
                        {i + 1 === state.length ? null : <Divider />}
                      </Box>
                    )}
                  </Draggable>
                ))}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </Box>

      {openPopper && (
        <ClickAwayListener onClickAway={() => setOpenPopper(false)}>
          <Popper
            id="simple_menu"
            anchorEl={anchorEl}
            open={openPopper}
            placement="bottom-end"
            disablePortal
            style={{
              padding: '5px 0px',
              zIndex: 1001
            }}
          >
            <Paper>
              {listMoreAction?.map((item: any) => (
                <MenuItem
                  key={item.id}
                  onClick={() => {
                    item.action();
                  }}
                >
                  <Typography variant="body1">{item.value}</Typography>
                </MenuItem>
              ))}
            </Paper>
          </Popper>
        </ClickAwayListener>
      )}
      {/* <Menu
        classes={{ paper: classes.paperMenu }}
        id="simple-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        {listMoreAction?.map((item: any) => (
          <MenuItem
            key={item.id}
            onClick={() => {
              item.action();
            }}
          >
            <Typography variant="body1">{item.value}</Typography>
          </MenuItem>
        ))}
      </Menu> */}

      <DialogCreateUpdateRule
        ruleSelected={ruleSelected}
        setRuleSelected={setRuleSelected}
        open={openDialogRule}
        setOpen={setOpenDialogRule}
      />

      <DialogConfirmDelete
        open={openDialogDelete}
        handleClose={handleClose}
        title="Xóa quy tắc"
        text="Bạn có chắc chắn muốn xóa quy tắc này không? Nếu xóa thì bạn không thể hoàn tác nữa."
        action={handleDeleteRule}
      />
    </>
  );
};

export default GroupRule;
