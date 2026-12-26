makeLesson("S217", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Trang",
        0
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "add",
        "Trang",
        1
      ],
      [
        "either",
        [
          "=",
          [
            "mod",
            [
              "var",
              "Trang"
            ],
            2
          ],
          0
        ],
        [
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trang"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "mod",
        [
          "var",
          "Trang"
        ],
        3
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trang": 2,
    "thirdWear": 2
  },
  "hint": "Trang lẻ:Đổi dấu ✓ thành nhãn LẺ.",
  "positions": [
    [
      -150,
      -88
    ],
    [
      150,
      -88
    ],
    [
      0,
      5
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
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
    "guide": "Bấm Sách để lật từ trang 0 sang 1, 2, 3… Cú xét phần dư khi chia 2; nền trang xanh có dấu ✓ nếu chẵn, nền trắng nếu lẻ. Cờ xanh mở lại trang 0.",
    "call": "Đánh dấu các trang chẵn",
    "alt": 4,
    "gestures": [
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
          "Trang": 2,
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Trang": 1,
          "thirdWear": 1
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
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Trang": 4,
          "thirdWear": 2
        }
      }
    ]
  }
});
