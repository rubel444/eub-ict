import InventoryStats from './InventoryStats'
import LabList from './LabList'
import AssetTable from './AssetTable'

export default function InventoryPanel({ labs, assets, invStats, onAddLab, onUpdateLab, onDeleteLab, onAddAsset, onUpdateAsset, onDeleteAsset, readOnly }) {
  return (
    <div className="space-y-6">
      <InventoryStats stats={invStats} />
      <LabList labs={labs} onAdd={onAddLab} onUpdate={onUpdateLab} onDelete={onDeleteLab} readOnly={readOnly} />
      <AssetTable assets={assets} labs={labs} onAdd={onAddAsset} onUpdate={onUpdateAsset} onDelete={onDeleteAsset} readOnly={readOnly} />
    </div>
  )
}
