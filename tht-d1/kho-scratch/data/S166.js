makeLesson("S166", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "clear"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "send",
        "Mái"
      ]
    ],
    [
      0,
      [
        "receive",
        "Mái"
      ],
      [
        "clear"
      ],
      [
        "penColor",
        "#28536f"
      ],
      [
        "width",
        3
      ],
      [
        "go",
        -60,
        -35
      ],
      [
        "down"
      ],
      [
        "go",
        [
          "mx"
        ],
        [
          "my"
        ]
      ],
      [
        "go",
        60,
        -35
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        7
      ],
      "kind": "variable",
      "wrong": [
        "go",
        [
          "mx"
        ],
        20
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 60,
    "y": -35,
    "lines": 2,
    "maxY": 50,
    "penLength": 213.93296591799918
  },
  "hint": "Mái lệch:Đặt thêm lựa chọn đỉnh lệch sang trái.",
  "positions": [
    [
      -60,
      -35
    ],
    [
      -160,
      -100
    ],
    [
      0,
      -92
    ],
    [
      0,
      70
    ]
  ],
  "upright": true,
  "sizes": [
    12,
    27,
    105,
    100
  ],
  "layers": [
    4,
    1,
    2,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chọn một trong hai chấm đỉnh trên bảng đỉnh. Bút nối chân trái (-60,-35) tới đúng đỉnh chạm rồi về chân phải (60,-35). Mái mới thay mái cũ; cờ xanh xóa.",
    "call": "Mái che kín cổng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -30,
              50
            ],
            "name": "Bảng đỉnh"
          }
        ],
        "expect": {
          "x": 60,
          "y": -35,
          "lines": 2,
          "maxY": 50,
          "penLength": 213.93296591799918
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              30,
              90
            ],
            "name": "Bảng đỉnh"
          }
        ],
        "expect": {
          "x": 60,
          "y": -35,
          "lines": 2,
          "maxY": 90,
          "penLength": 282.57881932931804
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -30,
              50
            ],
            "name": "Bảng đỉnh"
          },
          {
            "point": [
              30,
              90
            ],
            "name": "Bảng đỉnh"
          }
        ],
        "expect": {
          "x": 60,
          "y": -35,
          "lines": 2,
          "maxY": 90,
          "penLength": 282.57881932931804
        }
      }
    ]
  },
  "pen": true
});
