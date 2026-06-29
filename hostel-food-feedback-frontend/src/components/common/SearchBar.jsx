import React from 'react';
import { InputAdornment, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const SearchBar = ({ value, onChange, placeholder = 'Search...', sx = {} }) => {
  return (
    <TextField
      id="search-bar"
      size="small"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
          </InputAdornment>
        ),
      }}
      sx={{
        minWidth: 240,
        '& .MuiOutlinedInput-root': { borderRadius: 2 },
        ...sx,
      }}
    />
  );
};

export default SearchBar;
