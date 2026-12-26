makeLesson("S118", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mã",
        1
      ],
      [
        "set",
        "Tiếng",
        0
      ],
      [
        "go",
        50,
        10
      ],
      [
        "say",
        "Chọn còi"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Mã",
        [
          "-",
          3,
          [
            "var",
            "Mã"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Mã ",
          [
            "var",
            "Mã"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Tiếng",
        1
      ],
      [
        "note",
        70,
        0.25
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Mã"
          ],
          2
        ],
        [
          [
            "note",
            67,
            0.25
          ],
          [
            "add",
            "Tiếng",
            1
          ],
          [
            "go",
            -90,
            10
          ],
          [
            "say",
            "Quay lại"
          ]
        ],
        [
          [
            "go",
            110,
            10
          ],
          [
            "say",
            "Rời bến"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        120,
        -24
      ]
    ]
  ],
  "vars": [
    "Mã",
    "Tiếng"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        4,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Mã"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mã": 2,
    "Tiếng": 2,
    "notes": 2,
    "x": -90,
    "y": 10,
    "say": "Quay lại"
  },
  "hint": "Đảo mã:Thay 2 thành 1.",
  "positions": [
    [
      50,
      10
    ],
    [
      140,
      85
    ],
    [
      120,
      -24
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    27,
    48
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Chuông để đổi mã 1 hoặc 2; bấm Thuyền để thử hiệu lệnh. Mã 1 phát một tiếng gốc và rời bến sang phải. Mã 2 phát hai tiếng gốc và trở về bến bên trái. Thử cả hai mã.",
    "call": "Thuyền đáp đúng hiệu lệnh",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Mã": 2,
          "Tiếng": 2,
          "notes": 2,
          "x": -90,
          "y": 10,
          "say": "Quay lại"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Mã": 1,
          "Tiếng": 1,
          "notes": 1,
          "x": 110,
          "y": 10,
          "say": "Rời bến"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Mã": 1,
          "Tiếng": 1,
          "notes": 1,
          "x": 110,
          "y": 10,
          "say": "Rời bến"
        }
      }
    ]
  },
  "music": true
});
