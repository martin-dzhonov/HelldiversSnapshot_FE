import '../styles/PatchesPage.css';
import { useState } from 'react';
import { strategemsDict, weaponsDict } from '../constants_equipment';
import { patch_history } from '../patch_history_2';

const equipmentDict = {
    ...strategemsDict,
    ...weaponsDict,
};

const isStrategem = (itemId) =>
    Object.hasOwn(strategemsDict, itemId);

const isWeapon = (itemId) =>
    Object.hasOwn(weaponsDict, itemId);

function PatchChangeCard({ itemId, changes }) {
    const item = equipmentDict[itemId];

    const formatChange = (change) => {
        // Format: ["Magazine Capacity", [16, 13]]
        if (Array.isArray(change)) {
            const [title, values] = change;

            if (Array.isArray(values)) {
                return `${title}: ${values.join(' > ')}`;
            }

            // Format: ["Stagger", "Increased"]
            return `${title}: ${values}`;
        }

        // Format: "Increased stagger"
        return change;
    };

    const renderChangeList = (entries, type) => {
        if (!entries || entries.length === 0) {
            return null;
        }

        return (
            <ul className={`patch-change-list patch-change-${type}`}>
                {entries.map((change, index) => (
                    <li key={`${type}-${index}`}>
                        {formatChange(change)}
                    </li>
                ))}
            </ul>
        );
    };

    const buffs = changes.buff || [];
    const nerfs = changes.nerf || [];
    const other = changes['n/a'] || [];

    const hasBuffs = buffs.length > 0;
    const hasNerfsOrOther =
        nerfs.length > 0 || other.length > 0;

    // Don't render an empty changes container.
    const hasChanges = hasBuffs || hasNerfsOrOther;

    return (
        <div className="patch-change-card">
            {/* Equipment image and name */}
            <div className="patch-item-info">
                <div
                    className={`patch-item-image ${isWeapon(itemId)
                        ? 'patch-item-image-weapon'
                        : ''
                        }`}
                >
                    {item?.image && (
                        <img
                            src={item.image}
                            alt={item.nameFull || item.name || itemId}
                            loading="lazy"
                        />
                    )}
                </div>

                <div className="patch-item-name">
                    {item?.name || itemId}
                </div>
            </div>

            {/* Only render columns that contain changes */}
            {hasChanges && (
                <div className="patch-item-changes">
                    <div
                        className={`patch-change-columns ${hasBuffs && hasNerfsOrOther
                            ? 'patch-change-columns-both'
                            : 'patch-change-columns-single'
                            }`}
                    >
                        {/* Left column: buffs */}
                        {hasBuffs && (
                            <div className="patch-change-column">
                                {renderChangeList(buffs, 'buff')}
                            </div>
                        )}

                        {/* Right column: nerfs and other */}
                        {hasNerfsOrOther && (
                            <div className="patch-change-column">
                                {renderChangeList(nerfs, 'nerf')}
                                {renderChangeList(other, 'other')}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

function PatchesPage() {
    const patchVersions = Object.keys(patch_history).reverse();

    const [selectedPatch, setSelectedPatch] = useState(
        patchVersions[0] || ''
    );

    const patchChanges = patch_history[selectedPatch] || {};
    const entries = Object.entries(patchChanges);

    const strategemChanges = entries.filter(([itemId]) =>
        isStrategem(itemId)
    );

    const weaponChanges = entries.filter(([itemId]) =>
        isWeapon(itemId)
    );

    const otherChanges = entries.filter(
        ([itemId]) =>
            !isStrategem(itemId) && !isWeapon(itemId)
    );

    // Don't render category sections with no cards.
    const renderGrid = (items) => {
        if (items.length === 0) {
            return null;
        }

        return (
            <section className="patch-section">
                <div className="patch-changes-grid">
                    {items.map(([itemId, changes]) => (
                        <PatchChangeCard
                            key={itemId}
                            itemId={itemId}
                            changes={changes}
                        />
                    ))}
                </div>
            </section>
        );
    };

    return (
        <div className="content-wrapper patch-history-page">
            {/* Patch version selector */}
            <div className="patch-version-list">
                {patchVersions.map((version) => (
                    <button
                        key={version}
                        type="button"
                        className={`patch-version-button ${selectedPatch === version
                            ? 'patch-version-button-active'
                            : ''
                            }`}
                        onClick={() => setSelectedPatch(version)}
                    >
                        {version}
                    </button>
                ))}
            </div>

            {/* Equipment cards without category headings or empty sections */}
            <div className="patch-changes-list">
                {renderGrid(strategemChanges)}
                {renderGrid(weaponChanges)}
                {renderGrid(otherChanges)}
            </div>
        </div>
    );
}

export default PatchesPage;