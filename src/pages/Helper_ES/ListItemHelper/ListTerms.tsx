import {Box, Stack, Typography} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useHistory } from 'react-router-dom';
import ButtonInherit from 'src/components/Button/ButtonInherit';
const useStyles = makeStyles((theme: any) => ({
  boxParentTerms: {
    marginTop: '10px',
    padding: '0px 10px',
    [theme.breakpoints.up('md')]: {
      padding: '0px 129px'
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
  }
}));
const ListTerms = props => {
  const { listTerms } = props;
  const history = useHistory();
  const classes = useStyles();
  return (
    <Box className={classes.boxParentTerms}>
      {listTerms?.map((item, index) => {
        return (
          <Stack key={index}>
              <Box className={classes.boxParentSummary}>
                {item.list_summary_content?.map(item_child => {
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
                      
                      <Box
                        style={{
                          padding: '10px',
                          height: '175px'
                      }}>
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
                              <Typography style={{ fontWeight: 500 }}>Xem thêm</Typography>
                            </div>
                          }
                          action={() => { history.push(`${item_child.link_to}`) }}
                        />
                      </Box>
                    </Box>
                  );
                })}
              </Box>
          </Stack>
        );
      })}
    </Box>
  );
};

export default ListTerms;
