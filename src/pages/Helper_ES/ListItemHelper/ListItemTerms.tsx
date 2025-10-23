import { Box, Link, Stack, Typography } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ButtonInherit from 'src/components/Button/ButtonInherit';
const useStyles = makeStyles((theme: any) =>
  createStyles({
    boxParentTerms: {
      // marginTop: '10px',
      padding: '0px 10px',
      [theme.breakpoints.up('md')]: {
        padding: '40px 129px'
      },
      textAlign: 'justify'
    },
    boxHeader: {
      display: 'flex',
      alignItems: 'center',
      padding: '10px 0px'
    },
    linkIconTitle: {
      fontSize: '10px !important',
      margin: '0px 4px'
    },
    linkTitle: {
      textDecoration: 'none !important',
      '&:hover': {
        textDecoration: 'underline !important',
        cursor: 'pointer'
      }
    },
    titleContent: {
      fontWeight: '700 !important',
      fontSize: '16px !important',
      whiteSpace: 'nowrap'
    },
    boxSummary: {
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
      backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
      borderRadius: '10px',
    },
    boxParentSummary: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(337px, 1fr))',
      gridAutoFlow: 'row dense',
      gap: '20px',
    },
    scrollableContainer: {
      backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
      maxHeight: '806px',
      overflowY: 'auto',
      padding: '40px',
      border: '1px solid #ccc',
      borderRadius: '10px',
      '&::-webkit-scrollbar': {
        width: '0px',
        background: 'transparent'
      },
      scrollbarWidth: 'none',
      msOverflowStyle: 'none' 
    },
  })
);
function ListItemTerms(props) {
  const classes = useStyles();
  const { listItemTerms } = props;
  const downLoadFile = async (url: string, fileName: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob(); //object container file docx
      const aTag = document.createElement('a');
      const objectURL = URL.createObjectURL(blob); //save url temporary

      aTag.href = objectURL;
      aTag.setAttribute('download', fileName);

      document.body.appendChild(aTag);
      aTag.click(); //download
      document.body.removeChild(aTag); //remove element a

      URL.revokeObjectURL(objectURL); //release URL temporary (release memories)
    } catch (error) {}
  };
  return (
    <Box className={classes.boxParentTerms}>
      {listItemTerms.map((item, index) => {
        return (
          <Stack key={index}>
            {/* <Box className={classes.boxHeader}>
              <Link className={classes.linkTitle}>{item.title}</Link>
              <ArrowForwardIosIcon className={classes.linkIconTitle} />
              <Link className={classes.linkTitle}>{item.title_term}</Link>
              <ArrowForwardIosIcon className={classes.linkIconTitle} />
              <Link className={classes.linkTitle}>
                {item?.title_child_term}
              </Link>
            </Box> */}
            {['action_space_market', 'action_live_video'].includes(item.id) ? (
              <Box className={classes.boxParentSummary}>
                {item.list_summary_content.map(item_child => {
                  return (
                    <Box className={classes.boxSummary}>
                      <Box style={{
                          display: 'flex',
                          justifyContent: 'center'
                        }}>
                        <img
                          src={item_child?.img}
                          alt="image"
                          style={{
                            maxWidth: '100%',
                            height: 'auto', 
                            borderRadius: '10px 10px 0px 0px',
                            objectFit: 'contain' 
                          }} 
                        />
                      </Box>
                      <Typography
                        sx={{
                          fontWeight: 'bold',
                          textTransform: 'uppercase',
                          marginBottom: '10px',
                          padding: '10px'
                        }}
                      >
                        {item_child.title_content}
                      </Typography>
                      
                      <Box style={{ padding: '10px' }}>
                        {item_child.content_box}
                      </Box>
                      <Box
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          padding: '10px'
                        }}
                      >
                        <ButtonInherit
                          style={{
                            margin: '10px auto',
                            width: '385px'
                          }}
                          label={
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                              <Typography style={{ fontWeight: 500 }}>Download</Typography>
                            </div>
                          }
                          action={() =>
                            downLoadFile(
                              item_child.urlDocx,
                              item_child.nameDocx
                            )
                          }
                        />
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            ) : (
              <Box className={classes.scrollableContainer}>
                <Typography
                  variant="h3"
                  sx={{
                    fontSize: '16px',
                    fontWeight: '700',
                    textAlign: 'center',
                    width: '100%'
                  }}
                >
                  {item.title_content}
                </Typography>
                {item?.main_content}
                <Box>
                  <ul style={{ listStyle: 'none', margin: '15px 0px' }}>
                    {item.list_content.map((content, index) => (
                      <li key={index}>
                        <Typography
                          variant="h4"
                          className={classes.titleContent}
                        >
                          {`${content.id}. ${content.title}`}
                        </Typography>
                        <Typography sx={{ width: '100%' }}>
                          {content?.content}
                        </Typography>
                        <Typography> {content?.main_content}</Typography>
                        <ul style={{ listStyle: 'none' }}>
                          {content.sub_content !== undefined &&
                            content?.sub_content.map((sub_item, index) => {
                              return (
                                <li key={index}>
                                  <Typography>
                                    {sub_item?.id && sub_item?.id + '. '}
                                    {sub_item?.title}
                                  </Typography>
                                  {sub_item?.main_content !== undefined &&
                                    sub_item?.main_content}
                                  <ul style={{ listStyle: 'inside' }}>
                                    {sub_item?.sub_content_child !==
                                      undefined &&
                                      sub_item?.sub_content_child.map(
                                        (sub_item_detail, index) => {
                                          return (
                                            <li key={index}>
                                              <span>
                                                {sub_item_detail.title}
                                              </span>
                                              <p>
                                                {
                                                  sub_item_detail?.main_content_child
                                                }
                                              </p>
                                              <ul
                                                style={{
                                                  listStyle: 'lower-alpha',
                                                  width: '95%',
                                                  marginLeft: '25px'
                                                }}
                                              >
                                                {sub_item_detail?.list_item_content !==
                                                  undefined &&
                                                  sub_item_detail?.list_item_content.map(
                                                    (item_content, index) => {
                                                      return (
                                                        <li key={index}>
                                                          <span>
                                                            {
                                                              item_content?.title
                                                            }
                                                          </span>
                                                          <ul
                                                            style={{
                                                              listStyle:
                                                                'revert'
                                                            }}
                                                          >
                                                            {item_content?.item_content_child !==
                                                              undefined &&
                                                              item_content?.item_content_child.map(
                                                                (
                                                                  content_child,
                                                                  index
                                                                ) => {
                                                                  return (
                                                                    <li
                                                                      key={
                                                                        index
                                                                      }
                                                                    >
                                                                      {
                                                                        content_child.title
                                                                      }
                                                                    </li>
                                                                  );
                                                                }
                                                              )}
                                                          </ul>
                                                        </li>
                                                      );
                                                    }
                                                  )}
                                              </ul>
                                              <p>
                                                {sub_item_detail?.closing_content_child !==
                                                  undefined &&
                                                  sub_item_detail?.closing_content_child}
                                              </p>
                                            </li>
                                          );
                                        }
                                      )}
                                  </ul>
                                  {sub_item?.closing_content !== undefined &&
                                    sub_item?.closing_content}
                                </li>
                              );
                            })}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </Box>
                {item?.footerContent !== undefined && (
                  <Box>
                    <b>{item?.footerContent.detailFooterText}</b>
                    <Typography>
                      <b>{item?.footerContent.nameCompany}</b>
                    </Typography>
                    <Typography>
                      <p>{item?.footerContent.addressCompany}</p>
                    </Typography>
                    <div>{item?.footerContent.contactCompany}</div>
                  </Box>
                )}
                <Typography
                  sx={{
                    width: '100%',
                    textAlign: 'center',
                    margin: '10px 0px 15px 0px'
                  }}
                  component="i"
                >
                  <b>{item.text_thanks}</b>
                </Typography>
              </Box>
            )}
          </Stack>
        );
      })}
    </Box>
  );
}

export default ListItemTerms;
