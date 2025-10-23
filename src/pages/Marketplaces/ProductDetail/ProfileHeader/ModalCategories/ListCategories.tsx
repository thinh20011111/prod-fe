import React, { useState } from 'react';

import { createStyles, makeStyles } from '@mui/styles';
import { useTheme } from '@mui/material/styles';

import { Grid, Typography } from '@mui/material';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';

import { useHistory } from 'react-router-dom';

import { typeCategoriesChildren, listCategory } from './ModalCategories';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      itemContent: {
        cursor: 'pointer',
        padding: '1px 5px',
        '&:hover': {
          color: '#f38434'
        }
      },
      itemOpen: {
        display: 'flex',
        alignItems: 'center',
        cursor: 'pointer',
        color: theme.palette.mode === 'dark' ? '#a2aabe' : '#0006',
        '&:hover': {
          color: '#f38434'
        }
      }
    }),
  { index: 1 }
);

interface propsListCategories {
  listCategoryChildren: listCategory;
  setOpenCategories: any;
  arrayData: Array<typeCategoriesChildren>;
  idParent: string | number;
  fontWeight?: number;
  fontSize?: number;
  maxElement?: number;
}

const RenderListCategories = (props: propsListCategories) => {
  const {
    listCategoryChildren,
    setOpenCategories,
    arrayData,
    idParent,
    fontWeight,
    fontSize,
    maxElement
  } = props;
  const history = useHistory();
  const classes = useStyles();
  const theme = useTheme();
  const [maxEl, setMaxEl] = useState<number>(maxElement || 999999999999);
  const [open, setOpen] = useState(false);
  return (
    <>
      {arrayData.map((category, index) => {
        if (index === maxEl) {
          return (
            <Grid
              key={category?.id}
              className={classes.itemOpen}
              onClick={() => {
                setOpen(true);
                setMaxEl(arrayData.length);
              }}
            >
              <Typography>Thêm</Typography>
              <KeyboardArrowDown fontSize={'small'} />
            </Grid>
          );
        }
        if (index < maxEl)
          return (
            <>
              <Grid
                key={category?.id}
                className={classes.itemContent}
                onClick={() => {
                  setOpenCategories(false);
                  history.push(
                    `/marketplace/categories/${idParent}/${category.id}?sort_by=popular`
                  );
                }}
              >
                <Typography fontWeight={fontWeight} fontSize={fontSize}>
                  {category.text}
                </Typography>
              </Grid>
              {category.children && (
                // đệ quy xây list element categories
                <RenderListCategories
                  listCategoryChildren={listCategoryChildren}
                  setOpenCategories={setOpenCategories}
                  arrayData={category.children}
                  idParent={idParent}
                  maxElement={5}
                />
              )}
            </>
          );
        return null;
      })}
      {open && (
        <Grid
          className={classes.itemOpen}
          onClick={() => {
            setOpen(false);
            setMaxEl(maxElement || 999999999999);
          }}
        >
          <Typography>Đóng</Typography>
          <KeyboardArrowUp fontSize={'small'} />
        </Grid>
      )}
    </>
  );
};

export default RenderListCategories;
