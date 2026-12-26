makeLesson("S485", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Số vé",
        0
      ],
      [
        "set",
        "Đến",
        0
      ],
      [
        "set",
        "Báo",
        "Chờ"
      ],
      [
        "wipe",
        "Ưu"
      ],
      [
        "wipe",
        "Thường"
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "add",
        "Số vé",
        1
      ],
      [
        "push",
        [
          "var",
          "Số vé"
        ],
        "Ưu"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "add",
        "Số vé",
        1
      ],
      [
        "push",
        [
          "var",
          "Số vé"
        ],
        "Thường"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Đến",
        0
      ],
      [
        "either",
        [
          ">",
          [
            "length",
            "Ưu"
          ],
          0
        ],
        [
          [
            "set",
            "Đến",
            [
              "item",
              1,
              "Ưu"
            ]
          ],
          [
            "del",
            1,
            "Ưu"
          ]
        ],
        [
          [
            "if",
            [
              ">",
              [
                "length",
                "Thường"
              ],
              0
            ],
            [
              [
                "set",
                "Đến",
                [
                  "item",
                  1,
                  "Thường"
                ]
              ],
              [
                "del",
                1,
                "Thường"
              ]
            ]
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Đến"
          ],
          0
        ],
        [
          [
            "push",
            [
              "var",
              "Đến"
            ],
            "Dãy"
          ],
          [
            "set",
            "Báo",
            [
              "join",
              "Lên xe ",
              [
                "var",
                "Đến"
              ]
            ]
          ],
          [
            "send",
            "Báo"
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Hết vé"
          ],
          [
            "send",
            "Báo"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "var",
          "Báo"
        ]
      ]
    ]
  ],
  "vars": [
    "Số vé",
    "Đến",
    "Báo"
  ],
  "lists": {
    "Ưu": [],
    "Thường": [],
    "Dãy": []
  },
  "hiddenVars": [
    "Số vé",
    "Đến",
    "Báo"
  ],
  "bugs": [
    {
      "path": [
        3,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "length",
          "Ưu"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Số vé": 4,
    "Đến": 3,
    "list": "2,4,1,3",
    "Báo": "Lên xe 3",
    "priorityList": "",
    "normalList": ""
  },
  "hint": "Thêm hàng:Thử một loại vé thứ ba giữa ưu tiên và thường.",
  "positions": [
    [
      0,
      -125
    ],
    [
      155,
      -105
    ],
    [
      -110,
      -15
    ],
    [
      110,
      -15
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    30,
    80,
    80
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Vé A (ưu tiên) hoặc Vé B (thường) để thêm vé số tiếp theo vào đúng hàng. Bấm Xe nhỏ: lấy người đầu hàng ưu tiên nếu còn, nếu không thì lấy người đầu hàng thường. Cả hai hàng giữ thứ tự đến. Dãy ghi số vé đã lên xe. Bạn nhỏ báo số đang lên; cờ xanh làm mới.",
    "call": "Hiện thứ tự lên xe sau từng lượt",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Số vé": 4,
          "Đến": 3,
          "list": "2,4,1,3",
          "Báo": "Lên xe 3",
          "priorityList": "",
          "normalList": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Số vé": 2,
          "Đến": 0,
          "list": "1,2",
          "Báo": "Hết vé",
          "say": "Hết vé"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Số vé": 3,
          "Đến": 2,
          "list": "1,3,2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Số vé": 4,
          "Đến": 2,
          "list": "2",
          "priorityList": "4",
          "normalList": "1,3"
        }
      }
    ]
  },
  "visibleLists": {
    "Ưu": [
      5,
      5,
      140,
      100
    ],
    "Thường": [
      168,
      5,
      140,
      100
    ],
    "Dãy": [
      328,
      5,
      140,
      145
    ]
  },
  "printCompact": true
});
