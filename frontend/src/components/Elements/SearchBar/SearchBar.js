
import { Box, TextField, Typography } from "@mui/material";
import Filter from "../Filter/Filter"


export default function SearchBarWithFilter({
  search,
  setSearch,
  selection,
  setSelection,
  onSearch,
}) {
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
          />
        </form>
      </Box>

      {/* Filter selection */}
      <Filter selection={selection} setSelection={setSelection} />
    </Box>
  );
}
