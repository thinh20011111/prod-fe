import SearchIcon from '@mui/icons-material/Search';
import {
  Box,
  CircularProgress,
  FormControl,
  IconButton,
  InputBase,
  MenuItem,
  Pagination,
  Paper,
  Select,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  styled
} from '@mui/material';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useRouteMatch } from 'react-router-dom';
import { getCategoryGuideApi } from 'src/apis/socialMarketplace.api';
import { buttonColor } from 'src/constants/styles';
const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '100%',
    background: theme.palette.background.primary,
    display: 'flex',
    alignItems: 'center',
    minHeight: '100vh',
    flexDirection: 'column'
  },
  wrapTable: {
    width: '80%',
    marginTop: '30px'
  },
  wrapPagination: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '20px',
    height: '80px'
  },
  formControl: {
    minWidth: '100px'
  },
  selectInput: {
    padding: '6px 18px !important'
  },
  wrapSearch: {
    height: '108px',
    backgroundColor: buttonColor.backgroundColor,
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column'
    // gap: '30px',
    // position: 'fixed',
    // top: '52px',
  },
  wrapInput: {
    width: '50%'
  },
  searchBar: {
    p: '2px 4px',
    display: 'flex',
    alignItems: 'center',
    maxHeight: '40px',
    justifyContent: 'space-between',
    marginRight: '20px',
    borderRadius: '10px !important'
  },
  input: {
    marginLeft: '10px !important',
    flex: 1
  },
  searchIcon: {
    width: '100px',
    borderRadius: 'unset !important'
  },
  goButton: {
    width: '64px',
    height: '32px',
    border: theme.palette.border.light,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '4px',
    cursor: 'pointer',
    '&:hover': {
      color: buttonColor.backgroundColor,
      fontWeight: '500'
    }
  },
  goPage: {
    '& .MuiTextField-root': {
      height: '32px',
      width: '64px',
      borderRadius: '4px'
    },
    '& .MuiOutlinedInput-root': {
      height: '32px',
      width: '64px',
      borderRadius: '4px !important'
    },
    '& .MuiInputBase-root': {
      height: '32px',
      width: '64px',
      borderRadius: '4px'
    }
  }
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: 'rgba(0, 0, 0, 0.04)'
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14
  }
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  // '&:nth-of-type(odd)': {
  //   backgroundColor: theme.palette.action.hover
  // },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0
  }
}));

export default function CategoryGuide(props) {
  const classes = useStyles();
  const match: any = useRouteMatch();
  const [listCategories, setListCategories] = React.useState<any>([]);
  const [keyword, setKeyword] = React.useState<any>('');
  const [isLoading, setIsLoading] = React.useState<any>(false);
  const [pagination, setPagination] = React.useState<any>({
    page: 1,
    perPage: 16
  });
  const ref: any = React.useRef(null);
  const getCategoryGuide = async params => {
    let res = await getCategoryGuideApi(params);
    if (res.status === 200) {
      setListCategories(res.data);
      setIsLoading(false);
    }
  };

  const handleSearch = () => {
    getCategoryGuide({ q: keyword });
  };

  const handleChange = (event: unknown, newPage: number) => {
    setPagination(prev => ({
      ...prev,
      page: newPage
    }));
    ref.current.value = newPage;
  };

  const handleChangeRowsPerPage = event => {
    setPagination({
      perPage: event.target.value,
      page: 1
    });
  };

  const handleJumpPage = event => {
    setPagination(prev => ({
      ...prev,
      page: Number(ref.current.value)
    }));
  };

  React.useEffect(() => {
    getCategoryGuide({
      q: keyword,
      limit: pagination.perPage,
      page: pagination.page
    });
  }, [pagination]);

  return (
    <Box className={classes.root}>
      <Box className={classes.wrapSearch}>
        <Box className={classes.wrapInput}>
          <Paper
            className={classes.searchBar}
            sx={{
              width: '100%'
            }}
          >
            <InputBase
              className={classes.input}
              value={keyword}
              placeholder="Tìm kiếm ngành hàng bằng tên ngành hàng"
              onChange={e => setKeyword(e.target.value)}
              onKeyPress={e => {
                if (e.key === 'Enter') {
                  setIsLoading(true);
                  handleSearch();
                }
              }}
              inputProps={{
                maxLength: 120,
                'aria-label': 'search product'
              }}
            />
            <IconButton
              type="button"
              className={classes.searchIcon}
              aria-label="search"
              onClick={handleSearch}
            >
              <SearchIcon />
            </IconButton>
          </Paper>
        </Box>
      </Box>
      <Box className={classes.wrapTable}>
        {isLoading ? (
          <Box
            sx={{ display: 'flex', width: '100%', justifyContent: 'center' }}
          >
            <CircularProgress size={20} color={'inherit'} />
          </Box>
        ) : (
          <>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 700 }} aria-label="customized table">
                <TableHead>
                  <TableRow>
                    <StyledTableCell>Ngành hàng</StyledTableCell>
                    <StyledTableCell>Ngành hàng con</StyledTableCell>
                    <StyledTableCell>Ngành hàng cấp 3</StyledTableCell>
                    <StyledTableCell>Ngành hàng cấp 4</StyledTableCell>
                    <StyledTableCell>Ngành hàng cấp 5</StyledTableCell>
                    <StyledTableCell>Mã ngành hàng</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {listCategories?.data?.length
                    ? listCategories?.data.map(row => (
                        <StyledTableRow hover key={row.id}>
                          <StyledTableCell component="th" scope="row">
                            {row.parents.length > 0
                              ? row.parents[0].text
                              : row.text}
                          </StyledTableCell>
                          <StyledTableCell>
                            {row.parents.length > 0
                              ? row.parents.length === 1
                                ? row.text
                                : row.parents[1].text
                              : '-'}
                          </StyledTableCell>
                          <StyledTableCell>
                            {row.parents.length < 2
                              ? '-'
                              : row.parents.length === 2
                              ? row.text
                              : row.parents[2].text}
                          </StyledTableCell>
                          <StyledTableCell>
                            {row.parents.length < 3
                              ? '-'
                              : row.parents.length === 3
                              ? row.text
                              : row.parents[3].text}
                          </StyledTableCell>
                          <StyledTableCell>
                            {row.parents.length < 4
                              ? '-'
                              : row.parents.length === 4
                              ? row.text
                              : row.parents[4].text}
                          </StyledTableCell>
                          <StyledTableCell>{row.id}</StyledTableCell>
                        </StyledTableRow>
                      ))
                    : null}
                </TableBody>
              </Table>
            </TableContainer>
            <Box className={classes.wrapPagination}>
              <Pagination
                count={Math.ceil(
                  listCategories?.meta?.total / pagination.perPage
                )}
                // defaultPage={1}
                page={pagination.page}
                onChange={handleChange}
              />
              <FormControl className={classes.formControl}>
                <Select
                  value={pagination.perPage}
                  onChange={handleChangeRowsPerPage}
                  sx={{
                    // '&.MuiOutlinedInput-input': {
                    paddingRight: '14px !important'
                    // }
                  }}
                  inputProps={{
                    className: classes.selectInput
                  }}
                >
                  <MenuItem value={16}>16/trang</MenuItem>
                  <MenuItem value={32}>32/trang</MenuItem>
                  <MenuItem value={48}>48/trang</MenuItem>
                </Select>
              </FormControl>
              <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Typography>Đi tới trang</Typography>
                <TextField
                  hiddenLabel
                  id="filled-hidden-label-small"
                  defaultValue={1}
                  variant="outlined"
                  size="small"
                  inputRef={ref}
                  className={classes.goPage}
                />
                <Box className={classes.goButton} onClick={handleJumpPage}>
                  Go
                </Box>
              </Box>
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
}
