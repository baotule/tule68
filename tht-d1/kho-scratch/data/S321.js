makeLesson("S321", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Sát",
        0
      ],
      [
        "set",
        "Điểm",
        0
      ],
      [
        "set",
        "Kỷ lục",
        0
      ],
      [
        "go",
        -80,
        -30
      ],
      [
        "loop",
        [
          [
            "dx",
            8
          ],
          [
            "if",
            [
              ">",
              [
                "pos"
              ],
              80
            ],
            [
              [
                "x",
                -80
              ]
            ]
          ],
          [
            "wait",
            0.22
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Sát",
        [
          "math",
          "abs",
          [
            "pos"
          ]
        ]
      ],
      [
        "set",
        "Điểm",
        [
          "-",
          10,
          [
            "/",
            [
              "var",
              "Sát"
            ],
            8
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Điểm"
          ],
          [
            "var",
            "Kỷ lục"
          ]
        ],
        [
          [
            "set",
            "Kỷ lục",
            [
              "var",
              "Điểm"
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Điểm ",
          [
            "var",
            "Điểm"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "flag"
      ]
    ],
    [
      1,
      [
        "flag"
      ]
    ]
  ],
  "vars": [
    "Sát",
    "Điểm",
    "Kỷ lục"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3,
        2
      ],
      "kind": "variable",
      "wrong": [
        "-",
        0,
        [
          "/",
          [
            "var",
            "Sát"
          ],
          8
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Sát": 0,
    "Điểm": 10,
    "Kỷ lục": 10,
    "say": "Điểm 10"
  },
  "hint": "Thang điểm sai:Đổi số trừ từ 10 thành 0.",
  "positions": [
    [
      -40,
      90
    ],
    [
      120,
      90
    ],
    [
      -80,
      -30
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
    55
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 2,
    "taps": 1,
    "guide": "Bóng tự chạy ngang qua tâm. Chạm Bóng đang chạy: lệch mỗi 8 đơn vị mất một điểm. Tâm được 10 điểm, rìa 0 điểm. Chạm nhiều lần, giữ điểm cao nhất. Cờ xanh chơi lại.",
    "call": "Vạch lưu lần chạm sát nhất",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "waitX": {
              "actor": 2,
              "x": -48
            }
          },
          {
            "actor": 2
          },
          {
            "waitX": {
              "actor": 2,
              "x": 0
            }
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Sát": 0,
          "Điểm": 10,
          "Kỷ lục": 10,
          "say": "Điểm 10"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "waitX": {
              "actor": 2,
              "x": 48
            }
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Sát": 48,
          "Điểm": 4,
          "Kỷ lục": 4,
          "say": "Điểm 4"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "waitX": {
              "actor": 2,
              "x": -72
            }
          },
          {
            "actor": 2
          },
          {
            "waitX": {
              "actor": 2,
              "x": 0
            }
          },
          {
            "actor": 2
          },
          {
            "waitX": {
              "actor": 2,
              "x": 64
            }
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Sát": 64,
          "Điểm": 2,
          "Kỷ lục": 10,
          "say": "Điểm 2"
        }
      }
    ]
  }
});
