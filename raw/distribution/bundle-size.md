# Bundle Size

> Size of each distribution format and tree-shaking capabilities.

The production bundle (minified JS + CSS) weighs **~40 KB gzipped**. Scena has no runtime dependencies and loads nothing beyond the video source you provide.

## Distribution files

Each module format ships in two variants: a minified production build and an unminified development build with readable code and comments.

<table>
<thead>
  <tr>
    <th>
      File
    </th>
    
    <th>
      Format
    </th>
    
    <th>
      Raw
    </th>
    
    <th>
      Gzip
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      <code>
        scena.min.es.js
      </code>
    </td>
    
    <td>
      ES Module
    </td>
    
    <td>
      131.72 KB
    </td>
    
    <td>
      36.78 KB
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        scena.min.umd.js
      </code>
    </td>
    
    <td>
      UMD
    </td>
    
    <td>
      136.58 KB
    </td>
    
    <td>
      37.17 KB
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        scena.min.cjs.js
      </code>
    </td>
    
    <td>
      CommonJS
    </td>
    
    <td>
      132.03 KB
    </td>
    
    <td>
      36.82 KB
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        scena.es.js
      </code>
    </td>
    
    <td>
      ES Module
    </td>
    
    <td>
      325.65 KB
    </td>
    
    <td>
      76.91 KB
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        scena.umd.js
      </code>
    </td>
    
    <td>
      UMD
    </td>
    
    <td>
      336.39 KB
    </td>
    
    <td>
      77.83 KB
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        scena.cjs.js
      </code>
    </td>
    
    <td>
      CommonJS
    </td>
    
    <td>
      326.75 KB
    </td>
    
    <td>
      77.05 KB
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        scena.min.css
      </code>
    </td>
    
    <td>
      CSS
    </td>
    
    <td>
      20.43 KB
    </td>
    
    <td>
      3.19 KB
    </td>
  </tr>
  
  <tr>
    <td>
      <code>
        scena.css
      </code>
    </td>
    
    <td>
      CSS
    </td>
    
    <td>
      23.10 KB
    </td>
    
    <td>
      3.35 KB
    </td>
  </tr>
</tbody>
</table>
