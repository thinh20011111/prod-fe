import React, { ReactElement, useCallback, useEffect, useState } from 'react';

import { useHistory } from 'react-router-dom';

import { createStyles, makeStyles } from '@mui/styles';
import { CardMedia, Grid, Skeleton, Typography } from '@mui/material';

import { listCategories } from 'src/apis/socialMarketplace.api';

import Banner_Default_Freeship from 'src/assets/images/marketPlace/Banner_Default_Freeship.png';

import RenderListCategories from './ListCategories';

export interface typeCategoryParent {
  category_attributes: Array<any>;
  has_children: boolean;
  icon: string;
  id: string;
  level: number;
  parent_category_id: string;
  parent_tree: Array<any>;
  text: string;
}
export interface typeCategoriesChildren {
  id: string | number;
  text: string;
  parent_category_id: string;
  has_children: boolean;
  level: number;
  children?: Array<typeCategoriesChildren>;
}
export interface listCategory {
  [key: string]: Array<typeCategoriesChildren>;
}
interface propsComponent {
  listCategoriesParent: Array<typeCategoryParent>;
  setOpenCategories: any;
}

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      scroll: {
        overflowY: 'scroll',
        '&::-webkit-scrollbar': {
          width: '10px'
        },
        '&::-webkit-scrollbar-track': {
          background: theme.palette.mode === 'light' ? '#e5e5e5' : '#2c2c2c'
        },
        '&::-webkit-scrollbar-thumb': {
          background: theme.palette.mode === 'light' ? '#bdbdbd' : '#6b6b6b',
          borderRadius: '100px'
        },
        '&::-webkit-scrollbar-thumb:hover': {
          backgroundImage: 'linear-gradient(to bottom,#ffa400,#00aefd)'
        }
      },
      root: {
        width: '90% !important',
        backgroundColor: theme.palette.mode === 'dark' ? '#121212' : '#f1f2f5',
        position: 'fixed',
        padding: '30px 0px 30px 30px',
        zIndex: 1001,
        top: '113px',
        margin: '0 auto',
        borderRadius: '0px 0px 8px 8px',
        boxShadow: theme.palette.boxShadow.primary,
        border: theme.palette.border.light,
        borderTop: 'none',
        left: '50%',
        transform: 'translateX(-48%)'
      },
      sidebar: {
        overflowY: 'scroll',
        height: '60vh'
      },
      itemSideBar: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        height: '55px',
        padding: '5px 8px',
        cursor: 'pointer',
        '&:hover': {
          borderRadius: '4px',
          backgroundColor: theme.palette.mode === 'dark' ? '#424648' : '#e5f0f4'
        }
      },
      itemSideBarHover: {
        borderRadius: '4px',
        backgroundColor: theme.palette.mode === 'dark' ? '#424648' : '#e5f0f4'
      },
      avatarItem: {
        width: '46px !important',
        height: '46px !important'
      },
      contentModal: {
        paddingLeft: '16px',
        height: '60vh',
        overflowY: 'auto'
      }
    }),
  { index: 1 }
);
const ModalCategories = ({
  listCategoriesParent,
  setOpenCategories
}: propsComponent) => {
  const classes = useStyles();
  const history = useHistory();
  let timeoutId;

  const [categoryParent, setCategoryParent] = useState<string>(
    listCategoriesParent.length > 0 ? listCategoriesParent[0].text : ''
  );
  const [listCategoryChildren, setListCategoryChildren] =
    useState<listCategory>({});
  const [idParent, setIdParent] = useState<string>(
    listCategoriesParent.length > 0 ? listCategoriesParent[0].id : ''
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    getDataCategoryChildren(idParent);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listCategoriesParent]);

  useEffect(() => {
    if (listCategoriesParent.length > 0) {
      setIdParent(listCategoriesParent[0].id);
      setCategoryParent(listCategoriesParent[0].text);
    }
  }, [listCategoriesParent]);

  useEffect(() => {
    if (!listCategoryChildren[idParent]) {
      setIsLoading(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idParent]);

  const getDataCategoryChildren = useCallback(
    async (idCategory: string | number) => {
      if (!listCategoryChildren[idCategory]) {
        const res = await listCategories(idCategory, 2);
        if (res.status === 200) {
          setIsLoading(false);
          setListCategoryChildren((prev: any) => {
            return { ...prev, [idCategory]: res.data };
          });
        }
      }
    },
    [listCategoryChildren]
  );

  const handleMouseEnter = (category: typeCategoryParent) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      setCategoryParent(category.text);
      setIdParent(category.id);
      getDataCategoryChildren(category.id);
    }, 500);
  };

  const handleMouseLeave = (category: typeCategoryParent) => {
    clearTimeout(timeoutId);
  };

  const renderColumn = (quantityColumn: number) => {
    const arrayElement: Array<ReactElement> = [];
    for (let i = 0; i < quantityColumn; i++) {
      arrayElement.push(
        <Grid
          item
          xs={12 / quantityColumn}
          display={'flex'}
          flexDirection={'column'}
        >
          {listCategoryChildren[idParent] && (
            <RenderListCategories
              listCategoryChildren={listCategoryChildren}
              setOpenCategories={setOpenCategories}
              arrayData={listCategoryChildren[idParent].slice(
                Math.ceil(
                  listCategoryChildren[idParent].length / quantityColumn
                ) * i,
                Math.ceil(
                  listCategoryChildren[idParent].length / quantityColumn
                ) *
                  (i + 1) -
                  1
              )}
              idParent={idParent}
              fontWeight={500}
            />
          )}
        </Grid>
      );
    }
    return arrayElement;
  };

  return (
    <Grid container className={classes.root}>
      <Grid
        item
        xs={2.5}
        paddingRight={'10px'}
        className={`${classes.sidebar} ${classes.scroll}`}
      >
        {listCategoriesParent.length > 0 ? (
          listCategoriesParent.map((category, index) => {
            return (
              <Grid
                key={index}
                className={`${classes.itemSideBar} ${
                  category.id === idParent ? classes.itemSideBarHover : null
                }`}
                onMouseEnter={() => handleMouseEnter(category)}
                onMouseLeave={() => handleMouseLeave(category)}
                onClick={() => {
                  setOpenCategories(false);
                  history.push(
                    `/marketplace/categories/${category.id}?sort_by=popular`
                  );
                }}
              >
                <CardMedia
                  component="img"
                  src={category.icon}
                  className={classes.avatarItem}
                  alt={category.text}
                />
                <Typography>{category.text}</Typography>
              </Grid>
            );
          })
        ) : (
          <Skeleton height={100} />
        )}
      </Grid>
      <Grid item xs={9.5} className={classes.contentModal}>
        <Typography fontSize={20} fontWeight={700} letterSpacing={'0.4px'}>
          {categoryParent}
        </Typography>
        {isLoading && <Skeleton height={100} />}
        {!isLoading && (
          <Grid container display={'flex'}>
            <Grid item display={'flex'} xs={8.5}>
              {renderColumn(3)}
            </Grid>
            <Grid
              item
              container
              xs={3.5}
              rowSpacing={2}
              display={'flex'}
              flexDirection={'column'}
              justifyContent={'start'}
              paddingRight={'30px'}
            >
              <Grid item>
                <CardMedia
                  component="img"
                  width="100%"
                  height={250}
                  src={Banner_Default_Freeship}
                  alt={'Quang cao'}
                />
              </Grid>
              <Grid item>
                <CardMedia
                  component="img"
                  width="90%"
                  height={250}
                  src={Banner_Default_Freeship}
                  alt={'Quang cao'}
                />
              </Grid>
            </Grid>
          </Grid>
        )}
      </Grid>
    </Grid>
  );
};

export default ModalCategories;
