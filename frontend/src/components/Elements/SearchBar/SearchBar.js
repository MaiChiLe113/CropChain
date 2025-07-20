import { Box, TextField, Typography, IconButton, InputAdornment } from "@mui/material";
import { Clear, Search } from "@mui/icons-material";
import Filter from "../Filter/Filter"

export default function SearchBarWithFilter({
  search,
  setSearch,
  selection,
  setSelection,
  onSearch,
  onFilterChange, // New prop for custom filter handling
  onClear, // New prop for clearing search
}) {
  
  // Handle filter change - use custom handler if provided, otherwise use setSelection
  const handleFilterChange = (newSelection) => {
    if (onFilterChange) {
      onFilterChange(newSelection);
    } else {
      setSelection(newSelection);
    }
  };

  // Handle clear search
  const handleClear = () => {
    if (onClear) {
      onClear();
    } else {
      setSearch("");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        width: "auto",
        marginBottom: 4,
        gap: 2,
      }}
    >
      {/* Search input */}
      <Box sx={{ flexGrow: 1 }}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
          }}
        >
          <TextField
            fullWidth
            placeholder="Search for products, shops"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  {search && (
                    <IconButton
                      aria-label="clear search"
                      onClick={handleClear}
                      edge="end"
                      size="small"
                    >
                      <Clear />
                    </IconButton>
                  )}
                  <IconButton
                    aria-label="search"
                    onClick={onSearch}
                    edge="end"
                    type="submit"
                  >
                    <Search />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </form>
      </Box>

      {/* Filter selection */}
      <Filter 
        selection={selection} 
        setSelection={handleFilterChange}
      />
    </Box>
  );
}