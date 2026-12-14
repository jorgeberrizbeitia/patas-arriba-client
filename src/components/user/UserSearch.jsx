import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import IconTextField from '@components/ui/IconTextField'

function UserSearch({searchQuery, setSearchQuery}) {
  return (
    <IconTextField
      placeholder='busca un usuario aqui...'
      icon={<SearchOutlinedIcon />}
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  )
}

export default UserSearch