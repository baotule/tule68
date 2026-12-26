makeLesson("S370", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Biết",
        0
      ],
      [
        "back",
        "Ngày"
      ],
      [
        "say",
        ""
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "back",
        [
          "-",
          3,
          [
            "sky",
            "number"
          ]
        ]
      ],
      [
        "set",
        "Biết",
        1
      ],
      [
        "say",
        "Đã biết lối"
      ]
    ]
  ],
  "vars": [
    "Biết"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Biết",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Biết": 1,
    "back": 2,
    "say": "Đã biết lối"
  },
  "hint": "Lối thứ hai:Thêm một dấu đã biết khác.",
  "positions": [
    [
      -150,
      -120
    ],
    [
      150,
      -115
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    24,
    100
  ],
  "layers": [
    3,
    3,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Cửa mặt trời để mở lối bí mật sang phòng đêm; bấm tiếp để quay về. Biết=1 và nhãn Đã biết lối giữ nguyên kể cả lúc quay lại. Cờ xanh xóa dấu đã biết.",
    "call": "Sơ đồ hé các cửa bí mật đã biết",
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
          "Biết": 1,
          "back": 2,
          "say": "Đã biết lối"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Biết": 1,
          "back": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Biết": 1,
          "back": 2
        }
      }
    ]
  }
});
