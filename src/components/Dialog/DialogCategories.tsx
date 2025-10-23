import CloseIcon from '@mui/icons-material/Close';
import {
  Alert,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Skeleton,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { makeStyles, useTheme } from '@mui/styles';
import _ from 'lodash';
import * as React from 'react';
import { useEffect } from 'react';
import {
  productCategories,
  productCategoryParentSearchApi
} from 'src/apis/socialMarketplace.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, modalBackdrop, scrollStyle } from 'src/constants/styles';
import InputSearch from '../Input/SocialInput/InputSearch';

const useStyles = makeStyles((theme: any) => ({
  wrapContent: {
    height: '60vh',
    backgroundColor: theme.palette.background.primary,
    display: 'flex',
    flexWrap: 'nowrap',
    border: theme.palette.border.light,
    borderRadius: '8px'
  },
  wrapCol: {
    width: '20%'
  },
  linkToGuide: {
    color: theme.palette.text.social,
    cursor: 'pointer'
  },
  wrapSearch: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '20px',
    alignItems: 'center'
  },
  search: {
    width: '30%'
  }
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
    ...scrollStyle
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiPaper-root': {
    maxWidth: '1080px',
    width: '-webkit-fill-available',
    overflowX: 'auto'
  }
}));

const SkeletonItem = () => (
  <Box
    sx={{
      padding: '8px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    }}
  >
    {[...Array(20)].map((_, index) => (
      <Skeleton
        key={index}
        sx={{ borderRadius: '4px' }}
        variant="rectangular"
        animation="wave"
        width="100%"
        height={20}
      />
    ))}
  </Box>
);

interface DialogCategoriesProps {
  open: boolean;
  handleClose: () => void;
  categories: any;
  setCategories: any;
  productCategory?: any;
  setProductCategory?: any;
  setNotificationLeave?: any;
}

const DialogCategories: React.FC<DialogCategoriesProps> = props => {
  const {
    open,
    handleClose,
    categories,
    setCategories,
    productCategory = [],
    setProductCategory,
    setNotificationLeave
  } = props;

  const classes = useStyles();
  const theme: any = useTheme();

  const loadingLevel = Array.from({ length: 5 }, (_, index) => ({
    level: index + 1,
    loading: false
  }));

  const [isLoadingExtend, setIsLoadingExtend] = React.useState([
    ...loadingLevel
  ]);

  const [searchInput, setSearchInput] = React.useState<string>('');
  const [categoriesSelected, setCategoriesSelected] = React.useState<any>([]);
  console.log('🚀 - categoriesCurrent:', categoriesSelected);
  const [showMess, setShowMess] = React.useState<boolean>(false);
  const [arrayCategoryCurrent, setArrayCategoryCurrent] = React.useState<any>([
    ...productCategory
  ]);
  console.log('🚀 - productCategoryCurrent:', arrayCategoryCurrent);

  useEffect(() => {
    setCategoriesSelected(categories);
  }, [categories]);

  useEffect(() => {
    if (productCategory?.length === 0) {
      setIsLoadingExtend(prev =>
        prev.map(item => ({ ...item, loading: true }))
      );
    }
  }, [productCategory?.length]);

  useEffect(() => {
    if (!productCategory.length) {
      getListCategories(null, null, 1);
    }
  }, [productCategory.length]);

  const debounceSearchCategories = React.useCallback(
    _.debounce(async valueSearch => {
      try {
        let res;
        console.log(valueSearch.trim().length > 0);
        if (valueSearch.trim().length > 0) {
          res = await productCategoryParentSearchApi({
            q: valueSearch
          });
        } else {
          res = await productCategories(null, null);
        }

        if (res.status === 200) {
          setArrayCategoryCurrent([res.data]);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoadingExtend(loadingLevel);
      }
    }, 400),
    []
  );

  const getListCategories = async (id, params, level) => {
    let res = await productCategories(id, params);

    if (res.status === 200) {
      if (arrayCategoryCurrent?.length) {
        setArrayCategoryCurrent([
          ...arrayCategoryCurrent.slice(0, level),
          res.data
        ]);
      } else {
        setArrayCategoryCurrent([res.data]);
      }
      setIsLoadingExtend(loadingLevel);
    }
  };

  const handleKeyWordChange = newKeyword => {
    setSearchInput(newKeyword);
    setIsLoadingExtend(prev => prev.map(item => ({ ...item, loading: true })));
    debounceSearchCategories(newKeyword);
  };

  const handleListItemClick = categoryChild => {
    if (categoryChild?.status === 'activated') {
      setShowMess(false);
      if (categoryChild) {
        getListCategories(
          categoryChild.id,
          { subcategories: true },
          categoryChild.level
        );
        setIsLoadingExtend(prev =>
          prev.map(loading =>
            loading.level > categoryChild.level
              ? { ...loading, loading: true }
              : loading
          )
        );
      }

      if (categoriesSelected.length > 0) {
        if (
          !categoriesSelected.find(
            el => categoryChild.level.toString() === el.level.toString()
          )
        ) {
          setCategoriesSelected(prev => [...prev, categoryChild]);
        } else {
          setCategoriesSelected([
            ...categoriesSelected.slice(0, categoryChild.level - 1),
            categoryChild
          ]);
        }
      } else {
        setCategoriesSelected([categoryChild]);
      }
    } else setShowMess(true);
  };

  const renderList = item => {
    const fontWeight = categoriesSelected?.find(
      el => el.id.toString() === item.id.toString()
    )
      ? 700
      : 400;

    const colorText = categoriesSelected?.find(
      el => el.id.toString() === item.id.toString()
    )
      ? buttonColor.backgroundColor
      : 'text.primary';

    return (
      <ListItemButton key={item.id} onClick={() => handleListItemClick(item)}>
        <ListItemText
          primary={
            <Grid
              display={'flex'}
              justifyContent={'space-between'}
              alignItems={'center'}
            >
              <Typography
                fontSize={13}
                fontWeight={fontWeight}
                color={colorText}
              >
                {item?.text}
              </Typography>

              {item?.status !== 'activated' && (
                <Typography fontSize={8}>Không hỗ trợ</Typography>
              )}

              {item.has_children && (
                <i
                  className="fa-solid fa-chevron-right"
                  style={{
                    fontSize: '12px',
                    opacity: 0.7
                  }}
                ></i>
              )}
            </Grid>
          }
        />
      </ListItemButton>
    );
  };

  return (
    <Box>
      <BootstrapDialog
        open={open}
        scroll={'paper'}
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
        BackdropProps={modalBackdrop}
      >
        <DialogTitle id="alert-dialog-title">
          <Typography textAlign={'center'} fontWeight={500} fontSize={20}>
            Chỉnh sửa ngành hàng
          </Typography>
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: theme => theme.palette.grey[500]
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <Box className={classes.wrapSearch}>
            <Box className={classes.search}>
              <InputSearch
                label="Tên ngành hàng"
                handleKeywordChange={handleKeyWordChange}
                keyword={searchInput}
                setKeyword={setSearchInput}
              />
            </Box>
            <Typography fontSize={15} color={theme.palette.text.blur}>
              Chọn ngành hàng chính xác,{' '}
              <span
                className={classes.linkToGuide}
                onClick={() => {
                  window.open('/category-guide', '_blank');
                }}
              >
                bấm vào đây để tìm hiểu.
              </span>
            </Typography>
          </Box>

          <Box className={classes.wrapContent}>
            {[...Array(5)].map((_, index) => (
              <Box
                key={index}
                className={classes.wrapCol}
                overflow={isLoadingExtend[index].loading ? 'hidden' : 'auto'}
                borderRight={index === 4 ? null : theme.palette.border.light}
              >
                <List>
                  {isLoadingExtend[index].loading ? (
                    <SkeletonItem />
                  ) : arrayCategoryCurrent[index]?.length > 0 ? (
                    arrayCategoryCurrent[index].map(item => {
                      return renderList(item);
                    })
                  ) : (
                    <Typography fontSize={14} p={2} fontWeight={500}>
                      {index === 0 ? 'Không có dữ liệu' : ''}
                    </Typography>
                  )}
                </List>
              </Box>
            ))}
          </Box>

          {showMess && (
            <Box marginTop={'20px'}>
              <Alert severity="warning">
                Bạn không thể đăng sản phẩm vào ngành hàng này do chính sách hạn
                chế/cấm đăng bán sản phẩm liên quan đến ngành hàng.
              </Alert>
            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <ButtonInherit
            label="Hủy"
            style={{ marginRight: 0, marginLeft: 5 }}
            action={() => {
              setArrayCategoryCurrent(productCategory);
              handleClose();
            }}
          />
          <ButtonInherit
            disabled={
              categoriesSelected.length > 0 &&
              categoriesSelected[categoriesSelected.length - 1].has_children
            }
            label="Lưu"
            color={buttonColor.backgroundColor}
            style={{ marginRight: 0, marginLeft: 5 }}
            action={() => {
              handleClose();
              setNotificationLeave && setNotificationLeave(true);
              setProductCategory && setProductCategory(arrayCategoryCurrent);
              setCategories(categoriesSelected);
            }}
          />
        </DialogActions>
      </BootstrapDialog>
    </Box>
  );
};

export default DialogCategories;
