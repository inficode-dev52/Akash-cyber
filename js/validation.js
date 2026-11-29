window.AkashValidation={validPhone:v=>/^\+?[0-9 ]{10,16}$/.test(v.trim()),formatBytes:n=>n<1024*1024?(n/1024).toFixed(0)+' KB':(n/1024/1024).toFixed(2)+' MB'};
