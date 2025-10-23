import React from 'react';import {
  Box,
  Typography,
  Link,
  Divider,
  Button,
  ListItem,
  List,
  Collapse,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import CloseIcon from '@mui/icons-material/Close';
import InsertEmoticonIcon from '@mui/icons-material/InsertEmoticon';
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';
import FileCopyIcon from '@mui/icons-material/FileCopy';
import { useTheme } from 'styled-components';
const useStyles = makeStyles((theme: any) =>
  createStyles({
    boxItem: {
      paddingLeft: 10,
      maxWidth: '980px',
      width: '100%',
      height: '100%',
      margin: '0 auto',
      backgroundColor:
        theme.palette.mode === 'dark' ? 'black !important' : '#fff !important',
      color:
        theme.palette.mode === 'light' ? 'black !important' : '#fff !important'
    },
    linkTitle: {
      fontSize: '12px'
    },
    itemFlex: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    title: {
      fontSize: '22px !important',
      fontWeight: '700 !important'
    },
    itemHelper: {
      margin: '50px 0px'
    },
    textBold: {
      fontSize: '18px !important',
      fontWeight: '600 !important'
    },
    buttonHelper: {
      width: '100%',
      display: 'flex !important',
      justifyContent: 'space-between !important',
      fontSize: '16px !important',
      fontWeight: '600 !important',
      marginTop: '10px !important',
      padding: '10px !important',
      color:
        theme.palette.mode === 'light' ? 'black !important' : '#fff !important',
      whiteSpace: 'nowrap',
      '&.MuiButtonBase-root:hover': {
        backgroundColor: '#cccccc42 !important'
      }
    },
    boxItemChild: {
      padding: '0px 10px'
    },
    boxAction: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'end',
      margin: '10px 0px 20px',
      padding: '15px 10px',
      backgroundColor: '#cccccc52',
      borderRadius: '6px'
    },
    actionFeedback: {
      backgroundColor: '#fff',
      borderRadius: '6px',
      padding: '10px'
    },
    feedbackTitle: {
      fontSize: '14px !important',
      fontWeight: '600 !important',
      marginRight: '60px !important'
    },
    iconFeeback: {
      marginRight: '6px'
    },
    button: {
      backgroundColor: '#cccccc85 !important',
      color: '#000 !important',
      fontWeight: '600 !important'
    },
    listItemChild: {
      marginTop: '10px',
      marginLeft: 20,
      listStyleType: 'auto !important'
    },
    boxChild: {
      backgroundColor: '#cccccc2e !important',
      borderRadius: '6px',
      margin: '15px 10px',
      padding: '10px'
    },
    card: {
      margin: '30px 0',
      boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px}',
      padding: '30px !important',
      height: 170
    }
  })
);

const ListItemHelpers = props => {
  const { listItemHelpers } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const [showItems, setShowItems] = React.useState<any>([]);

  const renderList = (item, type) => {
    let itemChild = type === 'item_title' ? item?.info_child : item?.text_child;

    return (
      <Box
        className={classes.boxItemChild}
        sx={{ marginTop: type === 'item_title' ? '0px' : '40px' }}
      >
        <Typography
          sx={{
            marginTop: '10px',
            fontSize: type === 'item_title' ? '16px' : '20px',
            fontWeight: type === 'item_title' ? 'inherit' : '600'
          }}
        >
          {type === 'item_title' ? item?.text : item?.text_bold}
          {item?.table?.map((ta, index) => (
            <table
              key={index}
              style={{
                border: '1px solid black'
              }}
            >
              <thead style={{ width: '100%' }}>
                {ta?.thead?.map((th, index) => (
                  <tr key={index} style={{ display: 'flex', width: '100%' }}>
                    <th style={{ border: '1px solid black', width: '20%' }}>
                      {th?.title1}
                    </th>
                    <th style={{ border: '1px solid black', width: '80%' }}>
                      {th?.title2}
                    </th>
                  </tr>
                ))}
              </thead>
              <tbody>
                {ta?.tbody?.map((tb, index) => (
                  <tr key={index} style={{ display: 'flex', width: '100%' }}>
                    <td style={{ border: '1px solid black', width: '20%' }}>
                      {tb?.td1}
                    </td>
                    <td style={{ border: '1px solid black', width: '80%' }}>
                      {tb?.td2}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
          {item?.table?.map((ta, index) => (
            <TableContainer component={Paper} key={index}>
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    {ta?.th?.map((th, index) => (
                      <TableCell align="right" key={index}>
                        {th?.show === true && th?.text}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {ta?.tb?.map(tb => (
                    <TableRow
                      key={tb?.name}
                      sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">
                        {tb?.name}
                      </TableCell>
                      {tb?.check?.map((ck, index) => (
                        <TableCell align="right" key={index}>
                          {ck?.show && ck?.check_child}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ))}
          {item?.card && (
            <Box
              sx={{ borderRadius: '10px !important' }}
              className={classes.card}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <img
                  style={{ borderRadius: '50%', width: 35, height: 35 }}
                  src={item?.card?.avt}
                ></img>
                <Typography
                  sx={{ fontSize: 18, fontWeight: 600, marginLeft: 1 }}
                >
                  {item?.card?.title}
                </Typography>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div style={{ marginTop: 15 }}>
                  <Typography sx={{ fontSize: 18, fontWeight: 600 }}>
                    {item?.card?.type}
                  </Typography>
                  <Typography sx={{ color: '#65676b' }}>
                    {item?.card?.text_child}
                  </Typography>
                </div>
                <Button sx={{ backgroundColor: '#e4e6eb', height: 35 }}>
                  {item?.card?.icon}
                  {item?.card?.btn}
                </Button>
              </div>
            </Box>
          )}
        </Typography>
        {itemChild?.length && type === 'item_title' ? (
          <ul>
            {itemChild?.map((li, index) => (
              <li key={index} className={classes.listItemChild}>
                {li?.label}
                {li?.childrent
                  ? li?.childrent?.map((ci: any, index) => (
                      <ul key={index + 'ci'}>
                        <li
                          style={{
                            listStyleType: 'disc',
                            marginTop: '10px',
                            marginLeft: 20
                          }}
                        >
                          {ci?.childrent_label}
                          {ci?.list_childLabel?.map((it, index) => (
                            <ul key={index}>
                              <li style={{ marginLeft: 15 }}>
                                {it?.item_label}
                              </li>
                            </ul>
                          ))}
                        </li>
                      </ul>
                    ))
                  : null}
              </li>
            ))}
          </ul>
        ) : type === 'item_text_bold' ? (
          itemChild?.map((li, index) => (
            <Box key={index}>
              <Typography sx={{ marginTop: '10px' }}>
                {li?.label_child}
              </Typography>
              <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                {li?.box?.map((it, index) => (
                  <Box
                    key={index}
                    sx={{
                      backgroundColor: '#cccccc2e !important',
                      borderRadius: '6px',
                      margin: '15px 10px',
                      padding: '10px',
                      cursor: 'pointer'
                    }}
                  >
                    {it?.boxChild}
                  </Box>
                ))}
              </div>
              <ul>
                {li?.item_textChild?.map((tc, index) => (
                  <li
                    key={index}
                    style={{
                      ...tc?.styleList,
                      marginTop: '10px',
                      marginLeft: 20
                    }}
                  >
                    {tc?.textChild}
                    <ul style={{ marginLeft: 20 }}>
                      {tc?.listChild?.map((lc, index) => (
                        <li key={index}>
                          {lc?.listChildText}
                          <ul>
                            {lc?.childItem?.map((ic, index) => (
                              <li style={{ marginLeft: 10 }} key={index}>
                                {ic?.item}
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </Box>
          ))
        ) : null}
      </Box>
    );
  };

  const renderChildItems = il => {
    let openItems = showItems?.find(si => si === il?.id);

    return (
      <>
        <Button
          className={classes.buttonHelper}
          sx={{
            backgroundColor: openItems ? '#8ed1fc4f' : 'transparent',
            textTransform: 'inherit'
          }}
          onClick={() => {
            if (openItems) {
              setShowItems(showItems?.filter(si => si !== il.id));
            } else {
              setShowItems(prev => [...prev, il.id]);
            }
          }}
        >
          {il?.title_child}
          {openItems ? <KeyboardArrowDownIcon /> : <KeyboardArrowUpIcon />}
        </Button>
        {openItems ? (
          <>
            {il?.box_child ? (
              <Box className={classes.boxChild}>{il?.box_child}</Box>
            ) : null}
            {il?.item_title?.length
              ? il?.item_title?.map(it => renderList(it, 'item_title'))
              : null}
            {il?.item_textBold?.length
              ? il?.item_textBold?.map(tx => renderList(tx, 'item_text_bold'))
              : null}
            <Box className={classes.boxAction}>
              <Box className={classes.actionFeedback}>
                <Box className={classes.itemFlex}>
                  <Typography className={classes.feedbackTitle}>
                    Nội dung này có hữu ích không?
                  </Typography>
                  <CloseIcon sx={{ cursor: 'pointer' }} />
                </Box>
                <Box sx={{ marginTop: '10px' }} className={classes.itemFlex}>
                  <Button
                    className={classes.button}
                    sx={{
                      marginRight: '10px',
                      width: '50%',
                      textTransform: 'inherit'
                    }}
                  >
                    <InsertEmoticonIcon className={classes.iconFeeback} />
                    Có
                  </Button>
                  <Button
                    className={classes.button}
                    sx={{ width: '50%', textTransform: 'inherit' }}
                  >
                    <SentimentVeryDissatisfiedIcon
                      className={classes.iconFeeback}
                    />
                    Không
                  </Button>
                </Box>
              </Box>
              <Box>
                <Button
                  className={classes.button}
                  sx={{ padding: '5px 15px', textTransform: 'inherit' }}
                >
                  Xem toàn bộ bài viết
                </Button>
                <Button
                  className={classes.button}
                  sx={{ marginLeft: '10px', textTransform: 'inherit' }}
                >
                  <FileCopyIcon />
                </Button>
              </Box>
            </Box>
          </>
        ) : null}
      </>
    );
  };

  const renderItems = item => {
    return (
      <>
        {/* <Box
          className={classes.itemFlex}
          sx={{ justifyContent: 'start', padding: '10px 0px 15px' }}
        >
          <Link href="#" className={classes.linkTitle} underline="hover">
            Sử dụng Emso
          </Link>
          <NavigateNextIcon sx={{ fontSize: '15px' }} />
          <Link href="#" className={classes.linkTitle} underline="hover">
            {item?.title}
          </Link>
        </Box> */}
        <Typography className={classes.title}>{item?.title_helper}</Typography>
        <Divider />
        <>
          {item?.list_item?.map((el: any, index) => (
            <Box key={index + 'el'} className={classes.itemHelper}>
              <Typography
                className={classes.textBold}
                sx={{ marginBottom: '10px', fontWeight: 600 }}
              >
                {el?.title_item}
              </Typography>
              {el?.title_child?.map((it, index) => (
                <Box sx={{ marginTop: 1 }} key={index}>
                  {it?.child_text}
                  <ul>
                    {it?.list?.map((el, index) => (
                      <li style={{ marginTop: 10, marginLeft: 20 }} key={index}>
                        {el?.item_title}
                      </li>
                    ))}
                  </ul>
                </Box>
              ))}
              <Box>{el?.item_child?.map(il => renderChildItems(il))}</Box>
            </Box>
          ))}
        </>
      </>
    );
  };
  return (
    <Box className={classes.boxItem}>
      {listItemHelpers?.map(item => renderItems(item))}
    </Box>
  );
};

export default ListItemHelpers;
