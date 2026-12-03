import './TitleBar.css'
import classNames from 'classnames'
import { Button } from '../molecules/molecules.import'
import { userSystem } from '../../core/userSystem'
import { CloseWindow,MinimizeWindow,FullsizeWindow } from '../../core/WindowFunctions'

export default function Titlebar(){

    const userSystemName = userSystem.toLocaleLowerCase().trim().replaceAll(/\s/g,'')

    return(
        <div className={classNames('titlebar dFlex titlebar-'+userSystemName)}>
            <div data-tauri-drag-region></div>
            <div className="titlebar-buttonContainer dFlex">
                <Button id={'minimizeTitlebar'} onlyIcon={'true'} icon={'minimizeeye'} title={'Minimize'} iconSize={'12'} onClick={MinimizeWindow}></Button>
                <Button id={'fullsizeTitlebar'} onlyIcon={'true'} icon={userSystem === 'Mac OS'? 'windowmac':'window'} title={'Fullscreen'} iconSize={'12'} onClick={FullsizeWindow}></Button>
                <Button id={'closeTitlebar'} onlyIcon={'true'} icon={'close'} title={'Close'} iconSize={'12'} onClick={CloseWindow}></Button>
            </div>
        </div>
    )

}