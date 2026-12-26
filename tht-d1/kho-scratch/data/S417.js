makeLesson("S417", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giữ",
        0
      ],
      [
        "set",
        "Lý do",
        "Chờ"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "show"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "add",
        "Giữ",
        1
      ],
      [
        "set",
        "Lý do",
        "Sạch và khô"
      ],
      [
        "hide"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Lý do",
        "Giấy ướt"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Lý do",
        "Giấy bẩn"
      ]
    ]
  ],
  "vars": [
    "Giữ",
    "Lý do"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Giữ",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giữ": 1,
    "Lý do": "Sạch và khô",
    "thirdVisible": 0
  },
  "hint": "Giấy khác:Thêm tờ bẩn và ướt.",
  "positions": [
    [
      -175,
      -120
    ],
    [
      175,
      -120
    ],
    [
      -120,
      20
    ],
    [
      0,
      20
    ],
    [
      120,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    25,
    100,
    100,
    100
  ],
  "layers": [
    3,
    3,
    4,
    4,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Có ba tờ: sạch khô, sạch ướt, bẩn. Bấm từng tờ để phân loại; chỉ tờ sạch và khô được giữ. Lý do hiện trên bảng, giấy đúng biến mất vào thùng tái chế. Cờ xanh mở lại.",
    "call": "Hiện lý do loại tờ bẩn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Giữ": 1,
          "Lý do": "Sạch và khô",
          "thirdVisible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          }
        ],
        "expect": {
          "Giữ": 0,
          "Lý do": "Giấy ướt",
          "thirdVisible": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          }
        ],
        "expect": {
          "Giữ": 0,
          "Lý do": "Giấy bẩn",
          "thirdVisible": 1
        }
      }
    ]
  }
});
